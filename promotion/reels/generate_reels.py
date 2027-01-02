import asyncio, json, os, subprocess, textwrap
from datetime import datetime, timezone
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import edge_tts

ROOT = Path(__file__).resolve().parent
OUT = Path(os.environ.get("OUTPUT_DIR", "output"))
OUT.mkdir(parents=True, exist_ok=True)
BANK = json.loads((ROOT / "topics.json").read_text(encoding="utf-8"))
FONT = "/usr/share/fonts/truetype/noto/NotoSansDevanagari-Regular.ttf"
BOLD = "/usr/share/fonts/truetype/noto/NotoSansDevanagari-Bold.ttf"
if not Path(FONT).exists():
    FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
if not Path(BOLD).exists():
    BOLD = FONT

def font(size, bold=False):
    return ImageFont.truetype(BOLD if bold else FONT, size)

def wrap(draw, text, fnt, width):
    words, lines, line = text.split(), [], ""
    for word in words:
        candidate = (line + " " + word).strip()
        if draw.textbbox((0,0), candidate, font=fnt)[2] <= width:
            line = candidate
        else:
            if line: lines.append(line)
            line = word
    if line: lines.append(line)
    return lines

def render_card(item, path, index):
    im = Image.new("RGB", (1080,1920), "#102D26")
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((48,48,1032,1872), radius=48, fill="#F5F7F2")
    d.rounded_rectangle((80,80,1000,300), radius=34, fill="#174B3B")
    d.text((125,125), "LIFE SCIENCE ACADEMY", font=font(42,True), fill="white")
    d.text((125,205), "CSIR-NET  •  ALL STATE SETs", font=font(28), fill="#C9E8D8")
    d.rounded_rectangle((90,365,990,650), radius=32, fill="#DDEDE3")
    y=410
    for line in wrap(d,item["hook"],font(58,True),800)[:3]:
        d.text((135,y),line,font=font(58,True),fill="#143D30"); y+=82
    d.text((115,720), item["title"], font=font(38,True), fill="#16724E")
    y=810
    for p in item["points"]:
        lines=wrap(d,"• "+p,font(37),810)
        for line in lines:
            d.text((125,y),line,font=font(37),fill="#172B24"); y+=58
        y+=22
    d.rounded_rectangle((90,1510,990,1735), radius=30, fill="#174B3B")
    d.text((135,1560),"LEARN • PRACTICE • REVISE",font=font(36,True),fill="white")
    d.text((135,1635),"Explore free learning resources",font=font(30),fill="#D5EBDD")
    d.text((135,1685),"rahulthakurpatan.github.io/lifescienceacademy",font=font(25),fill="#D5EBDD")
    d.text((100,1790),"Educational draft • Verify before publishing",font=font(23),fill="#53685E")
    im.save(path, quality=95)

async def make_voice(text, path):
    tts = edge_tts.Communicate(text, voice="hi-IN-SwaraNeural", rate="+0%", volume="+0%")
    await tts.save(str(path))

def make_video(card, audio, video):
    probe = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(audio)],capture_output=True,text=True,check=True)
    duration = float(probe.stdout.strip()) + 1.0
    cmd = ["ffmpeg","-y","-loop","1","-i",str(card),"-i",str(audio),"-t",str(duration),
           "-vf","scale=1080:1920,zoompan=z='min(zoom+0.00035,1.035)':d=1:s=1080x1920:fps=30,format=yuv420p",
           "-r","30","-c:v","libx264","-preset","veryfast","-crf","24","-c:a","aac","-b:a","128k","-shortest",str(video)]
    subprocess.run(cmd,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)

def main():
    today = datetime.now(timezone.utc).date()
    categories = ["fact","mcq","app"]
    manifest=[]
    for i,cat in enumerate(categories):
        items=BANK[cat]
        item=items[(today.toordinal()+i) % len(items)]
        slug=f"{today.isoformat()}_{i+1}_{cat}"
        card=OUT/f"{slug}.png"; audio=OUT/f"{slug}.mp3"; video=OUT/f"{slug}.mp4"
        render_card(item,card,i)
        asyncio.run(make_voice(item["script"],audio))
        make_video(card,audio,video)
        manifest.append({"file":video.name,"category":cat,"title":item["title"],"script":item["script"],"caption":item["caption"]})
    (OUT/"approval-checklist.txt").write_text(
        "MANUAL APPROVAL REQUIRED\nReview science accuracy, pronunciation, layout, caption and CTA.\n"
        "Do not publish until approved. Then upload the same MP4 separately to Instagram Reels, Facebook Reels and YouTube Shorts.\n",
        encoding="utf-8")
    (OUT/"captions-and-scripts.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding="utf-8")
    print(f"Created {len(manifest)} draft reels in {OUT}")

if __name__=="__main__":
    main()
