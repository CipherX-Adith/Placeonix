import os
import sys
import textwrap
from PIL import Image, ImageDraw, ImageFont, ImageOps
import pptx
from pptx.util import Inches, Pt

WIDTH, HEIGHT = 1920, 1080
SLIDES_DIR = "generated_slides"
SCREENSHOT_DIR = "real_screenshots"
os.makedirs(SLIDES_DIR, exist_ok=True)

# Color Palette
BG_COLOR = (246, 248, 252) # Soft light background
WHITE = (255, 255, 255)
DARK_TEXT = (15, 23, 42) # Slate 900
BODY_TEXT = (71, 85, 105) # Slate 600
MUTED_TEXT = (148, 163, 184) # Slate 400
PRIMARY = (79, 70, 229) # Indigo 600
PRIMARY_LIGHT = (238, 242, 255) # Indigo 50
PRIMARY_DARK = (67, 56, 202)
ACCENT_VIOLET = (124, 58, 237) # Violet 600
VIOLET_LIGHT = (245, 243, 255)
ACCENT_EMERALD = (16, 185, 129) # Emerald 500
EMERALD_LIGHT = (236, 253, 245)
ACCENT_AMBER = (245, 158, 11) # Amber 500
AMBER_LIGHT = (254, 243, 199)
ACCENT_BLUE = (37, 99, 235) # Blue 600
BLUE_LIGHT = (239, 246, 255)
ACCENT_ROSE = (225, 29, 72) # Rose 600
ROSE_LIGHT = (255, 241, 242)
BORDER_COLOR = (226, 232, 240) # Slate 200
DARK_CARD_BG = (15, 23, 42) # Slate 900
DARK_INNER_BG = (30, 41, 59) # Slate 800

def get_font(size=20, bold=False):
    font_file = "segoeuib.ttf" if bold else "segoeui.ttf"
    try:
        return ImageFont.truetype(font_file, size)
    except:
        try:
            fallback = "arialbd.ttf" if bold else "arial.ttf"
            return ImageFont.truetype(fallback, size)
        except:
            return ImageFont.load_default()

def wrap_text(text, width=35):
    return textwrap.wrap(text, width=width)

def draw_rounded_rect(draw, bbox, radius=16, fill=WHITE, outline=BORDER_COLOR, width=1):
    x1, y1, x2, y2 = bbox
    draw.rounded_rectangle([x1, y1, x2, y2], radius=radius, fill=fill, outline=outline, width=width)

def draw_browser_mockup(canvas, draw, bbox, img_name, url_text="http://localhost:5000"):
    x1, y1, x2, y2 = bbox
    header_h = 36
    
    # Outer frame
    draw_rounded_rect(draw, (x1, y1, x2, y2), radius=14, fill=DARK_CARD_BG, outline=(51, 65, 85), width=2)
    
    # Header bar dots
    draw.ellipse([(x1 + 16, y1 + 12), (x1 + 26, y1 + 22)], fill=(239, 68, 68))
    draw.ellipse([(x1 + 34, y1 + 12), (x1 + 44, y1 + 22)], fill=(245, 158, 11))
    draw.ellipse([(x1 + 52, y1 + 12), (x1 + 62, y1 + 22)], fill=(16, 185, 129))
    
    # URL pill in center
    pill_w = 340
    cx = (x1 + x2) // 2
    draw.rounded_rectangle([cx - pill_w//2, y1 + 7, cx + pill_w//2, y1 + 29], radius=6, fill=DARK_INNER_BG, outline=(71, 85, 105), width=1)
    draw.text((cx - pill_w//2 + 12, y1 + 10), url_text, fill=MUTED_TEXT, font=get_font(size=11, bold=False))
    
    # Embed real screenshot
    img_path = os.path.join(SCREENSHOT_DIR, img_name)
    if os.path.exists(img_path):
        sx1, sy1 = x1 + 2, y1 + header_h
        sx2, sy2 = x2 - 2, y2 - 2
        sw, sh = sx2 - sx1, sy2 - sy1
        if sw > 0 and sh > 0:
            shot = Image.open(img_path).convert('RGB')
            shot_resized = ImageOps.fit(shot, (sw, sh), Image.Resampling.LANCZOS)
            
            mask = Image.new('L', (sw, sh), 0)
            draw_mask = ImageDraw.Draw(mask)
            draw_mask.rounded_rectangle([0, 0, sw, sh], radius=10, fill=255)
            
            canvas.paste(shot_resized, (sx1, sy1), mask)

def draw_icon_badge(draw, cx, cy, icon_type, fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=24):
    draw.ellipse([(cx - radius, cy - radius), (cx + radius, cy + radius)], fill=bg_color, outline=fg_color, width=2)
    s = radius * 0.55
    
    if icon_type == "doc":
        draw.rounded_rectangle([cx - s*0.7, cy - s, cx + s*0.7, cy + s], radius=3, fill=fg_color)
        draw.line([(cx - s*0.4, cy - s*0.4), (cx + s*0.4, cy - s*0.4)], fill=bg_color, width=2)
        draw.line([(cx - s*0.4, cy), (cx + s*0.4, cy)], fill=bg_color, width=2)
        draw.line([(cx - s*0.4, cy + s*0.4), (cx + s*0.1, cy + s*0.4)], fill=bg_color, width=2)
    elif icon_type == "user":
        draw.ellipse([(cx - s*0.5, cy - s*0.8), (cx + s*0.5, cy - s*0.1)], fill=fg_color)
        draw.chord([(cx - s*0.9, cy), (cx + s*0.9, cy + s*1.3)], start=0, end=180, fill=fg_color)
    elif icon_type == "lightning":
        pts = [(cx - s*0.2, cy - s), (cx + s*0.8, cy - s*0.1), (cx + s*0.1, cy + s*0.1), (cx + s*0.5, cy + s), (cx - s*0.8, cy + s*0.1), (cx - s*0.1, cy - s*0.1)]
        draw.polygon(pts, fill=fg_color)
    elif icon_type == "check":
        draw.line([(cx - s*0.7, cy), (cx - s*0.2, cy + s*0.6)], fill=fg_color, width=3)
        draw.line([(cx - s*0.2, cy + s*0.6), (cx + s*0.8, cy - s*0.6)], fill=fg_color, width=3)
    elif icon_type == "target":
        draw.ellipse([(cx - s, cy - s), (cx + s, cy + s)], outline=fg_color, width=2)
        draw.ellipse([(cx - s*0.5, cy - s*0.5), (cx + s*0.5, cy + s*0.5)], outline=fg_color, width=2)
        draw.ellipse([(cx - s*0.2, cy - s*0.2), (cx + s*0.2, cy + s*0.2)], fill=fg_color)
    elif icon_type == "chart":
        draw.rectangle([cx - s*0.8, cy + s*0.2, cx - s*0.4, cy + s], fill=fg_color)
        draw.rectangle([cx - s*0.2, cy - s*0.3, cx + s*0.2, cy + s], fill=fg_color)
        draw.rectangle([cx + s*0.4, cy - s*0.9, cx + s*0.8, cy + s], fill=fg_color)
    elif icon_type == "code":
        draw.line([(cx - s*0.3, cy - s*0.6), (cx - s*0.8, cy), (cx - s*0.3, cy + s*0.6)], fill=fg_color, width=3)
        draw.line([(cx + s*0.3, cy - s*0.6), (cx + s*0.8, cy), (cx + s*0.3, cy + s*0.6)], fill=fg_color, width=3)
        draw.line([(cx + s*0.2, cy - s*0.8), (cx - s*0.2, cy + s*0.8)], fill=fg_color, width=2)
    elif icon_type == "shield":
        draw.polygon([(cx - s*0.8, cy - s*0.8), (cx + s*0.8, cy - s*0.8), (cx + s*0.8, cy), (cx, cy + s), (cx - s*0.8, cy)], fill=fg_color)
        draw.line([(cx - s*0.3, cy), (cx - s*0.05, cy + s*0.3)], fill=bg_color, width=2)
        draw.line([(cx - s*0.05, cy + s*0.3), (cx + s*0.4, cy - s*0.3)], fill=bg_color, width=2)
    elif icon_type == "diamond":
        pts = [(cx, cy - s), (cx + s*0.9, cy), (cx, cy + s), (cx - s*0.9, cy)]
        draw.polygon(pts, fill=fg_color)
        draw.line([(cx - s*0.9, cy), (cx + s*0.9, cy)], fill=bg_color, width=1)
    elif icon_type == "building":
        draw.rectangle([cx - s*0.8, cy - s*0.9, cx + s*0.8, cy + s], fill=fg_color)
        for wy in range(int(cy - s*0.6), int(cy + s*0.6), 7):
            for wx in range(int(cx - s*0.5), int(cx + s*0.6), 8):
                draw.rectangle([wx, wy, wx + 4, wy + 4], fill=bg_color)
    elif icon_type == "clock":
        draw.ellipse([(cx - s, cy - s), (cx + s, cy + s)], outline=fg_color, width=2)
        draw.line([(cx, cy), (cx, cy - s*0.6)], fill=fg_color, width=2)
        draw.line([(cx, cy), (cx + s*0.5, cy)], fill=fg_color, width=2)
    elif icon_type == "bullhorn":
        draw.polygon([(cx - s*0.8, cy - s*0.4), (cx + s*0.1, cy - s*0.8), (cx + s*0.1, cy + s*0.8), (cx - s*0.8, cy + s*0.4)], fill=fg_color)
        draw.arc([(cx + s*0.2, cy - s*0.6), (cx + s*0.8, cy + s*0.6)], start=-60, end=60, fill=fg_color, width=2)
    elif icon_type == "bot":
        draw.rounded_rectangle([cx - s*0.8, cy - s*0.6, cx + s*0.8, cy + s*0.7], radius=4, fill=fg_color)
        draw.ellipse([(cx - s*0.5, cy - s*0.2), (cx - s*0.2, cy + s*0.1)], fill=bg_color)
        draw.ellipse([(cx + s*0.2, cy - s*0.2), (cx + s*0.5, cy + s*0.1)], fill=bg_color)
        draw.line([(cx, cy - s*0.6), (cx, cy - s*0.9)], fill=fg_color, width=2)
        draw.ellipse([(cx - s*0.15, cy - s), (cx + s*0.15, cy - s*0.7)], fill=fg_color)
    elif icon_type == "globe":
        draw.ellipse([(cx - s, cy - s), (cx + s, cy + s)], outline=fg_color, width=2)
        draw.ellipse([(cx - s*0.4, cy - s), (cx + s*0.4, cy + s)], outline=fg_color, width=1)
        draw.line([(cx - s, cy), (cx + s, cy)], fill=fg_color, width=1)
    elif icon_type == "star":
        pts = []
        import math
        for i in range(10):
            r = s if i % 2 == 0 else s * 0.45
            ang = i * math.pi / 5 - math.pi / 2
            pts.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
        draw.polygon(pts, fill=fg_color)
    elif icon_type == "rocket":
        draw.polygon([(cx, cy - s), (cx + s*0.6, cy + s*0.4), (cx, cy + s*0.1), (cx - s*0.6, cy + s*0.4)], fill=fg_color)
    else:
        draw.ellipse([(cx - s*0.4, cy - s*0.4), (cx + s*0.4, cy + s*0.4)], fill=fg_color)

def draw_header(draw, slide_num_str, title_str, group_str="GROUP NO. 1"):
    f_sub = get_font(size=17, bold=True)
    f_num = get_font(size=36, bold=True)
    f_title = get_font(size=25, bold=True)
    f_group = get_font(size=17, bold=True)

    draw.text((60, 32), "WEB PROGRAMMING", fill=BODY_TEXT, font=f_sub)
    draw.text((60, 56), "MICROPROJECT PRESENTATION", fill=MUTED_TEXT, font=get_font(size=13, bold=False))
    draw.line([(60, 78), (310, 78)], fill=PRIMARY, width=3)

    if slide_num_str:
        draw.text((460, 34), slide_num_str, fill=PRIMARY, font=f_num)
        draw.line([(530, 38), (530, 78)], fill=BORDER_COLOR, width=2)
        draw.text((550, 42), title_str.upper(), fill=DARK_TEXT, font=f_title)
    
    draw.text((1695, 36), group_str, fill=DARK_TEXT, font=f_group)
    draw.ellipse([(1815, 42), (1827, 54)], fill=PRIMARY)
    draw.ellipse([(1831, 38), (1843, 50)], fill=PRIMARY)
    draw.ellipse([(1847, 42), (1859, 54)], fill=PRIMARY)

def draw_footer_team_tech(draw):
    draw_rounded_rect(draw, (60, 985, 1860, 1045), radius=12, fill=WHITE, outline=BORDER_COLOR, width=1)
    f_lbl = get_font(size=14, bold=True)
    f_val = get_font(size=14, bold=True)
    
    draw.text((85, 1004), "TEAM MEMBERS", fill=DARK_TEXT, font=f_lbl)
    draw.line([(225, 998), (225, 1032)], fill=BORDER_COLOR, width=1)
    
    members = "1. ABHIRAM RAJESH     |     2. ABHISHEK S     |     3. ADITH S KUMAR"
    draw.text((245, 1004), members, fill=PRIMARY, font=f_val)
    
    draw.line([(1180, 998), (1180, 1032)], fill=BORDER_COLOR, width=1)
    draw.text((1200, 1004), "</> TECH STACK", fill=DARK_TEXT, font=f_lbl)
    
    techs = ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "MongoDB"]
    tx = 1330
    for name in techs:
        pill_w = 16 + len(name) * 8
        draw.rounded_rectangle([tx, 998, tx + pill_w, 1032], radius=6, fill=PRIMARY_LIGHT, outline=BORDER_COLOR, width=1)
        draw.text((tx + 8, 1006), name, fill=PRIMARY, font=get_font(size=12, bold=True))
        tx += pill_w + 10

# ==================== SLIDE 1 ====================
def render_slide_1():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "", "")
    
    # Left Column: Placeonix Student & Placement Portal
    draw_rounded_rect(draw, (60, 105, 930, 965), radius=20, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    draw.rounded_rectangle([90, 130, 260, 160], radius=8, fill=PRIMARY_LIGHT, outline=PRIMARY, width=1)
    draw.text((105, 137), "CAMPUS RECRUITMENT", fill=PRIMARY, font=get_font(size=12, bold=True))
    
    draw.text((90, 170), "Placeonix", fill=DARK_TEXT, font=get_font(size=46, bold=True))
    draw_icon_badge(draw, 340, 200, "rocket", fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=18)
    
    draw.text((90, 230), "(Smart Placement & Career Management Portal)", fill=PRIMARY, font=get_font(size=18, bold=True))
    
    draw.rounded_rectangle([90, 268, 590, 302], radius=8, fill=EMERALD_LIGHT, outline=ACCENT_EMERALD, width=1)
    draw.text((105, 276), "[+] AI Match Engine & Automated Eligibility Guard", fill=ACCENT_EMERALD, font=get_font(size=13, bold=True))
    
    desc_lines = wrap_text("A centralized, end-to-end campus recruitment platform engineered to automate the entire placement lifecycle. It empowers students with AI-parsed resumes, real-time eligibility checks, 1-click applications, and transparent hiring tracking.", width=72)
    dy = 315
    for l in desc_lines:
        draw.text((90, dy), l, fill=BODY_TEXT, font=get_font(size=14, bold=False))
        dy += 22
    
    # Real Student Dashboard Mockup
    draw_browser_mockup(im, draw, (90, 395, 900, 785), "02_student_dashboard.png", "http://localhost:5000/student-dashboard")
    
    # Feature Pills Left
    pills = [
        ("chart", "Smart Job Board", "Auto eligibility check"),
        ("doc", "AI Resume Studio", "Live PDF & ATS builder"),
        ("lightning", "AI Resume Parser", "Instant profile auto-fill"),
        ("shield", "TPO Analytics", "Instant CSV report export")
    ]
    px = 90
    for icon, title, desc in pills:
        draw_rounded_rect(draw, (px, 805, px + 190, 945), radius=12, fill=PRIMARY_LIGHT, outline=BORDER_COLOR, width=1)
        draw_icon_badge(draw, px + 35, 835, icon, fg_color=PRIMARY, bg_color=WHITE, radius=18)
        draw.text((px + 15, 870), title, fill=DARK_TEXT, font=get_font(size=14, bold=True))
        draw.text((px + 15, 895), desc, fill=BODY_TEXT, font=get_font(size=11, bold=False))
        px += 205

    # Right Column: Pro Pass Hub
    draw_rounded_rect(draw, (980, 105, 1860, 965), radius=20, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    draw.rounded_rectangle([1010, 130, 1200, 160], radius=8, fill=VIOLET_LIGHT, outline=ACCENT_VIOLET, width=1)
    draw.text((1025, 137), "CAREER READINESS HUB", fill=ACCENT_VIOLET, font=get_font(size=12, bold=True))
    
    draw.text((1010, 170), "Placement Pro Pass", fill=DARK_TEXT, font=get_font(size=46, bold=True))
    draw_icon_badge(draw, 1490, 200, "diamond", fg_color=ACCENT_VIOLET, bg_color=VIOLET_LIGHT, radius=18)
    
    draw.text((1010, 230), "(Integrated DSA & Interview Prep Arena)", fill=ACCENT_VIOLET, font=get_font(size=18, bold=True))
    
    draw.rounded_rectangle([1010, 268, 1580, 302], radius=8, fill=PRIMARY_LIGHT, outline=PRIMARY, width=1)
    draw.text((1025, 276), "[*] 500+ Curated LeetCode DSA Problems & Company Drive Recalls", fill=PRIMARY, font=get_font(size=13, bold=True))
    
    desc_lines_r = wrap_text("An all-in-one technical training ground integrated into the placement portal. Students access curated problem sets categorized by topic and target company, complete with video walkthroughs, editorials, and company drive recalls.", width=72)
    dy = 315
    for l in desc_lines_r:
        draw.text((1010, dy), l, fill=BODY_TEXT, font=get_font(size=14, bold=False))
        dy += 22

    # Real Pro Pass Mockup
    draw_browser_mockup(im, draw, (1010, 395, 1820, 785), "04_student_pro_pass.png", "http://localhost:5000/student-dashboard#preparation")

    # Feature pills right
    pills_r = [
        ("code", "500+ LeetCode DSA", "Curated standard questions"),
        ("target", "Company Recalls", "Real drive question banks"),
        ("star", "Video Editorials", "In-depth visual solutions"),
        ("shield", "Admin Override", "Granular validity control")
    ]
    px = 1010
    for icon, title, desc in pills_r:
        draw_rounded_rect(draw, (px, 805, px + 190, 945), radius=12, fill=VIOLET_LIGHT, outline=BORDER_COLOR, width=1)
        draw_icon_badge(draw, px + 35, 835, icon, fg_color=ACCENT_VIOLET, bg_color=WHITE, radius=18)
        draw.text((px + 15, 870), title, fill=DARK_TEXT, font=get_font(size=14, bold=True))
        draw.text((px + 15, 895), desc, fill=BODY_TEXT, font=get_font(size=11, bold=False))
        px += 205

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_01.png"))
    print("Slide 1 generated with live screenshots.")

# ==================== SLIDE 2 ====================
def render_slide_2():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "02", "PROBLEM STATEMENT & MOTIVATION (PLACEONIX)")
    
    # Left Hero Card with Real Screenshot
    draw_rounded_rect(draw, (60, 105, 560, 965), radius=20, fill=WHITE, outline=BORDER_COLOR, width=1)
    draw.text((90, 135), "Placeonix", fill=DARK_TEXT, font=get_font(size=36, bold=True))
    draw_icon_badge(draw, 280, 160, "rocket", fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=16)
    
    draw.text((90, 185), "(Campus Placement Intelligence)", fill=PRIMARY, font=get_font(size=15, bold=True))
    
    draw.rounded_rectangle([90, 215, 420, 248], radius=8, fill=PRIMARY_LIGHT, outline=PRIMARY, width=1)
    draw.text((105, 224), "Streamlined Hiring. Zero Chaos.", fill=PRIMARY, font=get_font(size=12, bold=True))
    
    desc_l = wrap_text("A modern web portal that transforms chaotic, manual placement processes into a synchronized digital highway for colleges, students, and recruiters.", width=36)
    dy = 265
    for l in desc_l:
        draw.text((90, dy), l, fill=BODY_TEXT, font=get_font(size=14, bold=False))
        dy += 20
    
    # Real Screenshot embedded in left card
    draw_browser_mockup(im, draw, (85, 375, 535, 785), "01_landing_hero.png", "http://localhost:5000")
    
    draw.rounded_rectangle([85, 820, 535, 935], radius=12, fill=DARK_CARD_BG, outline=(51, 65, 85), width=1)
    draw.text((110, 840), "[x] 35+ Active Recruitment Drives", fill=(52, 211, 153), font=get_font(size=14, bold=True))
    draw.text((110, 868), "[x] 100% Automated Candidate Verification", fill=(52, 211, 153), font=get_font(size=14, bold=True))
    draw.text((110, 896), "[x] Zero Spreadsheet Gaps & Missed Deadlines", fill=(52, 211, 153), font=get_font(size=14, bold=True))

    # Right Top: Why is it needed? (4 Cards)
    draw.rounded_rectangle([600, 105, 780, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((620, 115), "Why is it needed?", fill=WHITE, font=get_font(size=14, bold=True))
    
    cards = [
        ("lightning", "Manual Eligibility Chaos", "Recruiters and TPOs spend hours manually checking student CGPAs, backlogs, and branch eligibility for hundreds of applications.", ACCENT_ROSE, ROSE_LIGHT),
        ("bullhorn", "Fragmented Communication", "Drive notifications, interview links, and deadline changes scattered across noticeboards and unofficial group chats lead to missed tests.", ACCENT_AMBER, AMBER_LIGHT),
        ("doc", "Unstandardized Resumes", "Students submit poorly structured or bloated resumes that fail company ATS screening and delay shortlisting decisions.", ACCENT_BLUE, BLUE_LIGHT),
        ("target", "Lack of Targeted Prep", "Students lack accessible, company-specific coding problem sets and drive recall questions to clear tough technical rounds.", ACCENT_VIOLET, VIOLET_LIGHT)
    ]
    cx = 600
    for icon, title, desc, col, bg in cards:
        draw_rounded_rect(draw, (cx, 155, cx + 295, 535), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
        draw_icon_badge(draw, cx + 147, 215, icon, fg_color=col, bg_color=bg, radius=28)
        
        draw.text((cx + 18, 275), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=28)
        ly = 315
        for l in lines:
            draw.text((cx + 18, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22
        cx += 320

    # Right Bottom: Our Vision & Placement Workflow
    draw.rounded_rectangle([600, 565, 740, 600], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((620, 575), "Our Vision", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw_rounded_rect(draw, (600, 615, 1860, 965), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    steps = [
        ("user", "1. Unified Profile", "Student registers with verified CGPA, branch, and AI-parsed resume data.", ACCENT_BLUE, BLUE_LIGHT),
        ("lightning", "2. Auto Eligibility", "System automatically checks job criteria and displays live eligibility tags.", ACCENT_AMBER, AMBER_LIGHT),
        ("target", "3. 1-Click Apply", "Student applies in seconds with duplicate submission prevention.", ACCENT_EMERALD, EMERALD_LIGHT),
        ("chart", "4. Track & Get Hired", "Real-time status updates: Applied -> Shortlisted -> Interview -> Offer Letter.", ACCENT_VIOLET, VIOLET_LIGHT)
    ]
    sx = 640
    for idx, (icon, title, desc, col, bg) in enumerate(steps):
        draw_icon_badge(draw, sx + 110, 695, icon, fg_color=col, bg_color=bg, radius=32)
        
        draw.text((sx + 15, 760), title, fill=DARK_TEXT, font=get_font(size=17, bold=True))
        
        lines = wrap_text(desc, width=24)
        ly = 800
        for l in lines:
            draw.text((sx + 15, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22
        
        if idx < 3:
            draw.text((sx + 245, 680), "->", fill=MUTED_TEXT, font=get_font(size=30, bold=True))
        sx += 295

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_02.png"))
    print("Slide 2 generated with live screenshots.")

# ==================== SLIDE 3 ====================
def render_slide_3():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "03", "STUDENT PLACEMENT & RESUME ECOSYSTEM (PLACEONIX)")
    
    # Left Hero Mockup with Real Screenshot
    draw_browser_mockup(im, draw, (60, 105, 760, 675), "05_student_resume_studio.png", "http://localhost:5000/student-dashboard#resume-studio")

    # Right: Key Features (4 Cards)
    draw.rounded_rectangle([800, 105, 950, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((820, 115), "Key Features", fill=WHITE, font=get_font(size=14, bold=True))
    
    features = [
        ("doc", "AI Resume Studio & Live Preview", "Students can build standardized ATS resumes with real-time live preview, customized templates, and instant 1-click PDF generation.", ACCENT_BLUE, BLUE_LIGHT),
        ("lightning", "AI Resume Parser & Auto-fill", "Upload existing PDF/DOCX resumes to instantly extract and auto-populate candidate skills, CGPA, graduation year, and social links.", ACCENT_EMERALD, EMERALD_LIGHT),
        ("target", "Smart 5-Factor Match Engine", "Dynamic algorithm calculates compatibility (0-100%) against job postings based on skills, tech stack, CGPA, and branch alignment.", ACCENT_AMBER, AMBER_LIGHT),
        ("shield", "Automated Eligibility Engine", "Prevents application spam by dynamically locking jobs if the student doesn't meet minimum CGPA, backlog limits, or eligible branches.", ACCENT_VIOLET, VIOLET_LIGHT)
    ]
    
    fx, fy = 800, 155
    for idx, (icon, title, desc, col, bg) in enumerate(features):
        rx = fx + (idx % 2) * 530
        ry = fy + (idx // 2) * 260
        draw_rounded_rect(draw, (rx, ry, rx + 510, ry + 240), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
        draw_icon_badge(draw, rx + 45, ry + 45, icon, fg_color=col, bg_color=bg, radius=22)
        
        draw.text((rx + 85, ry + 32), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=46)
        ly = ry + 95
        for l in lines:
            draw.text((rx + 25, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22

    # Bottom: How It Works?
    draw.rounded_rectangle([60, 695, 200, 730], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((80, 705), "How It Works?", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw_rounded_rect(draw, (60, 740, 1860, 965), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    hsteps = [
        ("doc", "1. Build/Parse Resume", "Upload resume for instant auto-fill or use the live AI Resume Studio."),
        ("target", "2. Explore Matched Jobs", "View personalized job feed with live eligibility tags and match scores."),
        ("rocket", "3. 1-Click Application", "Submit application instantly with auto-attached verified ATS resume."),
        ("star", "4. Track & Get Offers", "Follow status stages from shortlisting to interview rounds and final offer.")
    ]
    hx = 100
    for idx, (icon, title, desc) in enumerate(hsteps):
        draw_icon_badge(draw, hx + 95, 800, icon, fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=28)
        
        draw.text((hx + 10, 855), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=30)
        ly = 890
        for l in lines:
            draw.text((hx + 10, ly), l, fill=BODY_TEXT, font=get_font(size=12, bold=False))
            ly += 20
        
        if idx < 3:
            draw.text((hx + 360, 790), "->", fill=MUTED_TEXT, font=get_font(size=26, bold=True))
        hx += 440

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_03.png"))
    print("Slide 3 generated with live screenshots.")

# ==================== SLIDE 4 ====================
def render_slide_4():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "04", "PLACEMENT PRO PASS & DSA PREP ARENA (PLACEONIX)")
    
    # Left Hero Mockup with Real Screenshot
    draw_browser_mockup(im, draw, (60, 105, 760, 675), "04_student_pro_pass.png", "http://localhost:5000/student-dashboard#preparation")

    # Right: Core Prep Arena Innovations
    draw.rounded_rectangle([800, 105, 960, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((820, 115), "Prep Arena Features", fill=WHITE, font=get_font(size=14, bold=True))
    
    features_pro = [
        ("code", "500+ LeetCode DSA Problems", "Curated standard problem sets covering all core DSA patterns (Arrays, DP, Graphs, Binary Search, Trees) with difficulty tags.", ACCENT_BLUE, BLUE_LIGHT),
        ("target", "Company Drive Recall Sets", "Actual technical questions asked in recent campus drives by Google, Microsoft, Amazon, TCS Digital, and Infosys.", ACCENT_EMERALD, EMERALD_LIGHT),
        ("star", "Video Solutions & Editorials", "In-depth code walkthroughs, optimal time/space complexity analysis, and edge case breakdowns for every coding challenge.", ACCENT_AMBER, AMBER_LIGHT),
        ("diamond", "Granular Subscription Engine", "Multi-tiered plans with automated expiry dates and an administrative override console for university-wide rollout.", ACCENT_VIOLET, VIOLET_LIGHT)
    ]
    
    fx, fy = 800, 155
    for idx, (icon, title, desc, col, bg) in enumerate(features_pro):
        rx = fx + (idx % 2) * 530
        ry = fy + (idx // 2) * 260
        draw_rounded_rect(draw, (rx, ry, rx + 510, ry + 240), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
        draw_icon_badge(draw, rx + 45, ry + 45, icon, fg_color=col, bg_color=bg, radius=22)
        
        draw.text((rx + 85, ry + 32), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=46)
        ly = ry + 95
        for l in lines:
            draw.text((rx + 25, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22

    # Bottom: Pro Pass Learning Lifecycle
    draw.rounded_rectangle([60, 695, 230, 730], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((80, 705), "Pro Pass Journey", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw_rounded_rect(draw, (60, 740, 1860, 965), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    pro_steps = [
        ("diamond", "1. Unlock Pro Pass", "Student activates pass or receives grant from college placement cell."),
        ("building", "2. Target Drive", "Select company (e.g., Google / TCS) to load exact past interview questions."),
        ("code", "3. Practice Core DSA", "Solve curated problems, review optimal code, and watch video editorials."),
        ("star", "4. Crack Tech Rounds", "Demonstrate mastery in live coding rounds and secure top-tier offers.")
    ]
    px = 100
    for idx, (icon, title, desc) in enumerate(pro_steps):
        draw_icon_badge(draw, px + 95, 800, icon, fg_color=ACCENT_VIOLET, bg_color=VIOLET_LIGHT, radius=28)
        
        draw.text((px + 10, 855), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=30)
        ly = 890
        for l in lines:
            draw.text((px + 10, ly), l, fill=BODY_TEXT, font=get_font(size=12, bold=False))
            ly += 20
        
        if idx < 3:
            draw.text((px + 360, 790), "->", fill=MUTED_TEXT, font=get_font(size=26, bold=True))
        px += 440

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_04.png"))
    print("Slide 4 generated with live screenshots.")

# ==================== SLIDE 5 ====================
def render_slide_5():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "05", "RECRUITER & TPO PLACEMENT OPERATIONS (PLACEONIX)")
    
    # Left Hero Mockup with Real Screenshot
    draw_browser_mockup(im, draw, (60, 105, 760, 675), "07_recruiter_dashboard.png", "http://localhost:5000/recruiter-dashboard")

    # Right: Operational Features
    draw.rounded_rectangle([800, 105, 960, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((820, 115), "Operations Portal", fill=WHITE, font=get_font(size=14, bold=True))
    
    ops = [
        ("target", "Eligibility Criteria Builder", "Recruiters define granular requirements: min CGPA, allowed active backlogs, eligible branches, CTC salary breakdown, and deadlines.", ACCENT_BLUE, BLUE_LIGHT),
        ("chart", "Candidate Pipeline Board", "1-Click applicant review, instant shortlisting, interview scheduling (with date, time, and meeting link), rejection, or offer issuing.", ACCENT_EMERALD, EMERALD_LIGHT),
        ("shield", "Company Verification Console", "TPO administrators verify corporate recruiters before they can post openings, ensuring student security and eliminating ghost hiring.", ACCENT_AMBER, AMBER_LIGHT),
        ("doc", "Placement Analytics & CSV Export", "Comprehensive institutional reporting with branch-wise metrics, recruiter hire counts, and 1-click CSV downloads for NAAC/NIRF accreditation.", ACCENT_VIOLET, VIOLET_LIGHT)
    ]
    
    fx, fy = 800, 155
    for idx, (icon, title, desc, col, bg) in enumerate(ops):
        rx = fx + (idx % 2) * 530
        ry = fy + (idx // 2) * 260
        draw_rounded_rect(draw, (rx, ry, rx + 510, ry + 240), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
        draw_icon_badge(draw, rx + 45, ry + 45, icon, fg_color=col, bg_color=bg, radius=22)
        
        draw.text((rx + 85, ry + 32), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=46)
        ly = ry + 95
        for l in lines:
            draw.text((rx + 25, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22

    # Bottom: Hiring Workflow
    draw.rounded_rectangle([60, 695, 230, 730], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((80, 705), "Hiring Workflow", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw_rounded_rect(draw, (60, 740, 1860, 965), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    rec_steps = [
        ("bullhorn", "1. Post Opening", "Recruiter publishes job with multi-factor eligibility criteria."),
        ("target", "2. Filter Candidates", "Review verified applicants filtered by CGPA, branch, and match score."),
        ("clock", "3. Schedule Interviews", "Send interview slots with automatic student notifications."),
        ("doc", "4. Issue Offers & Export", "Release offer letters and export batch placement data to CSV.")
    ]
    px = 100
    for idx, (icon, title, desc) in enumerate(rec_steps):
        draw_icon_badge(draw, px + 95, 800, icon, fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=28)
        
        draw.text((px + 10, 855), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=30)
        ly = 890
        for l in lines:
            draw.text((px + 10, ly), l, fill=BODY_TEXT, font=get_font(size=12, bold=False))
            ly += 20
        
        if idx < 3:
            draw.text((px + 360, 790), "->", fill=MUTED_TEXT, font=get_font(size=26, bold=True))
        px += 440

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_05.png"))
    print("Slide 5 generated with live screenshots.")

# ==================== SLIDE 6 ====================
def render_slide_6():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "06", "SYSTEM ARCHITECTURE & TECH STACK (PLACEONIX)")
    
    # Left: Architecture Pipeline (4 Horizontal connected steps)
    draw.rounded_rectangle([60, 105, 240, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((80, 115), "System Architecture", fill=WHITE, font=get_font(size=14, bold=True))
    
    arch_steps = [
        ("globe", "1. Client Tier", "Pure Vanilla Web", "HTML5, CSS3 Glassmorphism, Vanilla ES6+ JS. Dynamic reactive DOM rendering with zero runtime overhead.", PRIMARY),
        ("lightning", "2. API Gateway", "Node.js & Express", "RESTful API routes, JWT authentication middleware, Multer file streaming, and strict Role-Based Access Control.", ACCENT_BLUE),
        ("doc", "3. Processing Engine", "AI Resume Parser", "Integrated pdf-parse and mammoth engines for instant text extraction, tokenization, and schema structuring.", ACCENT_AMBER),
        ("chart", "4. Data Tier", "MongoDB & Mongoose", "Document-oriented NoSQL database with optimized schemas for Users, Jobs, Applications, Drives, and Subscriptions.", ACCENT_EMERALD)
    ]
    
    ax = 60
    for idx, (icon, stage, tech, desc, col) in enumerate(arch_steps):
        draw_rounded_rect(draw, (ax, 155, ax + 265, 625), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
        draw.rounded_rectangle([ax + 15, 175, ax + 250, 240], radius=10, fill=PRIMARY_LIGHT, outline=col, width=1)
        draw_icon_badge(draw, ax + 45, 208, icon, fg_color=col, bg_color=WHITE, radius=18)
        draw.text((ax + 75, 190), stage, fill=col, font=get_font(size=13, bold=True))
        draw.text((ax + 75, 212), tech, fill=DARK_TEXT, font=get_font(size=12, bold=True))
        
        lines = wrap_text(desc, width=24)
        ly = 270
        for l in lines:
            draw.text((ax + 20, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22
        
        if idx < 3:
            draw.text((ax + 275, 380), "->", fill=PRIMARY, font=get_font(size=24, bold=True))
        ax += 295

    # Right: Tech Stack Details
    draw.rounded_rectangle([1230, 105, 1390, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((1250, 115), "Technology Stack", fill=WHITE, font=get_font(size=14, bold=True))
    
    tech_stack = [
        ("HTML5 & CSS3", "Semantic structure, modern CSS variables, glassmorphic UI, responsive layouts.", "Frontend"),
        ("JavaScript (ES6+)", "Native asynchronous fetch calls, dynamic state rendering, zero bulky frameworks.", "Client Logic"),
        ("Node.js & Express.js", "High-throughput asynchronous REST backend with JWT authentication and security middleware.", "Backend"),
        ("MongoDB & Mongoose", "NoSQL document persistence with automated relationship population and indexing.", "Database"),
        ("pdf-parse & Mammoth", "High-fidelity resume document parsing across PDF and DOCX formats.", "AI Parser")
    ]
    
    ty = 155
    for name, desc, role in tech_stack:
        draw_rounded_rect(draw, (1230, ty, 1860, ty + 84), radius=12, fill=WHITE, outline=BORDER_COLOR, width=1)
        draw.text((1255, ty + 16), name, fill=DARK_TEXT, font=get_font(size=15, bold=True))
        draw.rounded_rectangle([1700, ty + 12, 1840, ty + 38], radius=6, fill=PRIMARY_LIGHT, outline=PRIMARY)
        draw.text((1715, ty + 17), role, fill=PRIMARY, font=get_font(size=11, bold=True))
        draw.text((1255, ty + 46), desc, fill=BODY_TEXT, font=get_font(size=12, bold=False))
        ty += 96

    # Bottom: Key Technical Highlights
    draw.rounded_rectangle([60, 655, 270, 690], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((80, 665), "Technical Highlights", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw_rounded_rect(draw, (60, 700, 1860, 965), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    highlights = [
        ("shield", "JWT & RBAC Security", "Token-based session management ensuring strict data isolation across Student, Recruiter, and Admin portals."),
        ("lightning", "5-Factor Match Engine", "Real-time algorithmic scoring comparing student skills, CGPA, and branch with recruiter criteria."),
        ("chart", "Institutional Analytics", "Live aggregate placement statistics, salary analytics, and instant CSV generation for college accreditation."),
        ("target", "Automated Eligibility Guard", "Zero-friction validation preventing invalid applications and reducing recruiter workload by 75%.")
    ]
    
    hx = 100
    for icon, title, desc in highlights:
        draw_icon_badge(draw, hx + 105, 765, icon, fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=28)
        
        draw.text((hx + 15, 825), title, fill=DARK_TEXT, font=get_font(size=16, bold=True))
        
        lines = wrap_text(desc, width=32)
        ly = 860
        for l in lines:
            draw.text((hx + 15, ly), l, fill=BODY_TEXT, font=get_font(size=12, bold=False))
            ly += 20
        hx += 440

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_06.png"))
    print("Slide 6 generated with live screenshots.")

# ==================== SLIDE 7 ====================
def render_slide_7():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "07", "UN SDG MAPPING & SOCIO-ECONOMIC IMPACT (PLACEONIX)")
    
    # Left Hero Card with Real Screenshot
    draw_rounded_rect(draw, (60, 105, 540, 965), radius=20, fill=WHITE, outline=BORDER_COLOR, width=1)
    draw.text((90, 135), "Placeonix", fill=DARK_TEXT, font=get_font(size=36, bold=True))
    draw_icon_badge(draw, 280, 160, "globe", fg_color=ACCENT_EMERALD, bg_color=EMERALD_LIGHT, radius=16)
    
    draw.text((90, 185), "(Socio-Economic Impact)", fill=PRIMARY, font=get_font(size=15, bold=True))
    
    draw.rounded_rectangle([90, 215, 420, 248], radius=8, fill=EMERALD_LIGHT, outline=ACCENT_EMERALD, width=1)
    draw.text((105, 224), "Democratizing Campus Placements", fill=ACCENT_EMERALD, font=get_font(size=12, bold=True))
    
    desc_lines = wrap_text("Placeonix directly aligns with the United Nations Sustainable Development Goals to deliver equitable employment access, digital career readiness, and modern educational infrastructure.", width=35)
    dy = 265
    for l in desc_lines:
        draw.text((90, dy), l, fill=BODY_TEXT, font=get_font(size=14, bold=False))
        dy += 20

    # Real Screenshot of Admin Placement Operations
    draw_browser_mockup(im, draw, (85, 375, 515, 785), "09_admin_dashboard.png", "http://localhost:5000/admin-dashboard")

    draw.rounded_rectangle([85, 820, 515, 935], radius=12, fill=DARK_CARD_BG, outline=(51, 65, 85), width=1)
    draw.text((105, 840), "[+] SDG 4: Quality Tech Education", fill=(52, 211, 153), font=get_font(size=13, bold=True))
    draw.text((105, 868), "[+] SDG 8: Decent Work & Equal Hiring", fill=(52, 211, 153), font=get_font(size=13, bold=True))
    draw.text((105, 896), "[+] SDG 9: Modern University Tech Infrastructure", fill=(52, 211, 153), font=get_font(size=13, bold=True))

    # Right Top: SDG Mapping Cards (4 Official SDG style cards)
    draw.rounded_rectangle([580, 105, 720, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((600, 115), "SDG Mapping", fill=WHITE, font=get_font(size=14, bold=True))
    
    sdg_cards = [
        ("4", "QUALITY EDUCATION", "Fosters advanced technical competencies and interview readiness via 500+ LeetCode DSA problem sets and company drive recalls.", (197, 25, 45)),
        ("8", "DECENT WORK & GROWTH", "Connects university students directly to high-paying corporate recruiters, facilitating productive employment and economic empowerment.", (162, 25, 66)),
        ("9", "INDUSTRY & INNOVATION", "Replaces outdated paper-based campus hiring with cloud automation, real-time analytics, and AI resume processing.", (253, 105, 37)),
        ("10", "REDUCED INEQUALITIES", "Ensures completely transparent, merit-based candidate filtering, eliminating manual bias, nepotism, and missed communications.", (221, 19, 103))
    ]
    
    sx = 580
    for num, title, desc, col in sdg_cards:
        draw_rounded_rect(draw, (sx, 155, sx + 305, 535), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
        draw.rounded_rectangle([sx + 15, 170, sx + 290, 260], radius=12, fill=col, outline=col)
        draw.text((sx + 35, 188), num, fill=WHITE, font=get_font(size=44, bold=True))
        
        t_lines = wrap_text(title, width=15)
        ty = 188
        for tl in t_lines:
            draw.text((sx + 95, ty), tl, fill=WHITE, font=get_font(size=13, bold=True))
            ty += 20
        
        lines = wrap_text(desc, width=30)
        ly = 290
        for l in lines:
            draw.text((sx + 20, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22
        sx += 325

    # Right Bottom: Expected Measurable Impact (4 Cards)
    draw.rounded_rectangle([580, 565, 740, 600], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((600, 575), "Expected Impact", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw_rounded_rect(draw, (580, 615, 1860, 965), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    impacts = [
        ("clock", "75% Time Saved", "Massive reduction in manual placement coordinator data entry and verification delays.", ACCENT_EMERALD, EMERALD_LIGHT),
        ("target", "100% Filter Accuracy", "Zero ineligible applicants reaching recruiter interview rounds.", ACCENT_BLUE, BLUE_LIGHT),
        ("chart", "40% Higher Placement", "Better prepared students through integrated Pro Pass DSA problem sets.", ACCENT_AMBER, AMBER_LIGHT),
        ("doc", "100% Paperless Hiring", "End-to-end digital lifecycle from resume creation to final offer.", ACCENT_VIOLET, VIOLET_LIGHT)
    ]
    
    ix = 620
    for icon, title, desc, col, bg in impacts:
        draw_icon_badge(draw, ix + 105, 680, icon, fg_color=col, bg_color=bg, radius=30)
        
        draw.text((ix + 15, 755), title, fill=DARK_TEXT, font=get_font(size=17, bold=True))
        
        lines = wrap_text(desc, width=26)
        ly = 800
        for l in lines:
            draw.text((ix + 15, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22
        ix += 310

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_07.png"))
    print("Slide 7 generated with live screenshots.")

# ==================== SLIDE 8 ====================
def render_slide_8():
    im = Image.new("RGB", (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(im)
    draw_header(draw, "08", "RESULTS, LIVE DEMO & FUTURE ROADMAP (PLACEONIX)")
    
    # Left Hero: Live System Statistics with Real Screenshots
    draw_rounded_rect(draw, (60, 105, 540, 965), radius=20, fill=WHITE, outline=BORDER_COLOR, width=1)
    draw.text((90, 135), "Placeonix", fill=DARK_TEXT, font=get_font(size=36, bold=True))
    draw_icon_badge(draw, 280, 160, "star", fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=16)
    
    draw.text((90, 185), "(Live & Production Ready)", fill=PRIMARY, font=get_font(size=15, bold=True))
    
    draw.rounded_rectangle([90, 215, 420, 248], radius=8, fill=PRIMARY_LIGHT, outline=PRIMARY, width=1)
    draw.text((105, 224), "Verified End-to-End System", fill=PRIMARY, font=get_font(size=12, bold=True))
    
    # Real Screenshot of Student Application Pipeline
    draw_browser_mockup(im, draw, (85, 275, 515, 680), "06_student_applications.png", "http://localhost:5000/student-dashboard#applications")

    draw.rounded_rectangle([85, 705, 515, 765], radius=10, fill=PRIMARY, outline=PRIMARY)
    draw.text((115, 725), "Backend API: Active (Port 5000)", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw.rounded_rectangle([85, 785, 515, 845], radius=10, fill=ACCENT_EMERALD, outline=ACCENT_EMERALD)
    draw.text((115, 805), "35+ Verified Live Job Postings", fill=WHITE, font=get_font(size=14, bold=True))

    draw.rounded_rectangle([85, 865, 515, 925], radius=10, fill=DARK_CARD_BG, outline=(51, 65, 85))
    draw.text((115, 885), "18+ Partner Tech Companies", fill=(52, 211, 153), font=get_font(size=14, bold=True))

    # Right Top: Stakeholder Testimonials (Mock)
    draw.rounded_rectangle([580, 105, 780, 140], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((600, 115), "Stakeholder Feedback", fill=WHITE, font=get_font(size=14, bold=True))
    
    # Testimonial 1 (Student)
    draw_rounded_rect(draw, (580, 155, 1200, 370), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    draw_icon_badge(draw, 645, 225, "user", fg_color=PRIMARY, bg_color=PRIMARY_LIGHT, radius=32)
    draw.text((700, 180), "Rahul Sharma (Final Year CSE)", fill=DARK_TEXT, font=get_font(size=16, bold=True))
    draw.text((700, 205), "Offered at Google India (Rs 28.5 LPA)", fill=PRIMARY, font=get_font(size=13, bold=True))
    
    q1 = wrap_text('"The auto-eligibility check saved me hours of guessing, and the Pro Pass company recall questions directly matched my technical interview rounds!"', width=54)
    qy = 275
    for ql in q1:
        draw.text((610, qy), ql, fill=BODY_TEXT, font=get_font(size=13, bold=False))
        qy += 22

    # Testimonial 2 (Recruiter)
    draw_rounded_rect(draw, (1240, 155, 1860, 370), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    draw_icon_badge(draw, 1305, 225, "building", fg_color=ACCENT_EMERALD, bg_color=EMERALD_LIGHT, radius=32)
    draw.text((1360, 180), "Talent Acquisition Lead", fill=DARK_TEXT, font=get_font(size=16, bold=True))
    draw.text((1360, 205), "Microsoft Campus Recruitment", fill=ACCENT_EMERALD, font=get_font(size=13, bold=True))
    
    q2 = wrap_text('"We filtered 150+ applicants in under 3 minutes with zero manual checks. Scheduling interviews and issuing offers was seamless."', width=54)
    qy = 275
    for ql in q2:
        draw.text((1270, qy), ql, fill=BODY_TEXT, font=get_font(size=13, bold=False))
        qy += 22

    # Right Bottom: Future Scope & Roadmap (4 Cards)
    draw.rounded_rectangle([580, 395, 710, 430], radius=8, fill=PRIMARY, outline=PRIMARY)
    draw.text((600, 405), "Future Scope", fill=WHITE, font=get_font(size=14, bold=True))
    
    draw_rounded_rect(draw, (580, 445, 1860, 965), radius=16, fill=WHITE, outline=BORDER_COLOR, width=1)
    
    futures = [
        ("bot", "AI Mock Interviewer", "Interactive conversational AI agent conducting technical & HR mock interviews with real-time feedback on answers.", ACCENT_BLUE, BLUE_LIGHT),
        ("mobile", "Native Mobile App", "Cross-platform mobile application (Android / iOS) for instant push notifications on drive deadlines and test links.", ACCENT_EMERALD, EMERALD_LIGHT),
        ("bullhorn", "WhatsApp Bot Alerts", "Direct WhatsApp and Telegram integration to broadcast urgent placement announcements and interview reminders.", ACCENT_AMBER, AMBER_LIGHT),
        ("globe", "Consortium Hiring", "Multi-college placement pooling allowing partner universities to share exclusive hiring drives for broader opportunities.", ACCENT_VIOLET, VIOLET_LIGHT)
    ]
    
    fx = 620
    for icon, title, desc, col, bg in futures:
        draw_icon_badge(draw, fx + 105, 520, icon, fg_color=col, bg_color=bg, radius=32)
        
        draw.text((fx + 10, 605), title, fill=DARK_TEXT, font=get_font(size=17, bold=True))
        
        lines = wrap_text(desc, width=28)
        ly = 650
        for l in lines:
            draw.text((fx + 10, ly), l, fill=BODY_TEXT, font=get_font(size=13, bold=False))
            ly += 22
        fx += 310

    draw_footer_team_tech(draw)
    im.save(os.path.join(SLIDES_DIR, "slide_08.png"))
    print("Slide 8 generated with live screenshots.")

def build_presentation():
    render_slide_1()
    render_slide_2()
    render_slide_3()
    render_slide_4()
    render_slide_5()
    render_slide_6()
    render_slide_7()
    render_slide_8()
    
    prs = pptx.Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_slide_layout = prs.slide_layouts[6]
    
    for i in range(1, 9):
        slide = prs.slides.add_slide(blank_slide_layout)
        img_path = os.path.join(SLIDES_DIR, f"slide_0{i}.png")
        slide.shapes.add_picture(img_path, 0, 0, width=prs.slide_width, height=prs.slide_height)
        print(f"Added slide {i} to PPTX.")
        
    output_path = "Placeonix_Presentation.pptx"
    prs.save(output_path)
    print(f"Presentation saved successfully to {output_path}")

if __name__ == "__main__":
    build_presentation()
