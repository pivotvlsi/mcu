#!/usr/bin/env perl
use strict;
use warnings;
use utf8;
use FindBin;
use Cwd qw(abs_path);
use IO::Socket::INET;
use Test::More;
use Time::HiRes qw(sleep);
use Selenium::Remote::Driver;

binmode(STDOUT, ':encoding(UTF-8)');
binmode(STDERR, ':encoding(UTF-8)');

my $विलम्बः = exists $ENV{GUI_TEST_DELAY} ? $ENV{GUI_TEST_DELAY} : 1.0;
sub विरामः { sleep($विलम्बः) if $विलम्बः > 0; }

# Self-contained HTTP server + ChromeDriver lifecycle (no external wrapper needed)
my $मूलमार्गः   = abs_path("$FindBin::Bin/../..");
my $विभाग_http  = $ENV{HTTP_PORT}     || 8080;
my $विभाग_sel   = $ENV{SELENIUM_PORT} || 4444;
my $क्रोमचालकः  = $ENV{CHROMEDRIVER}  || 'C:\Users\rnish\vscode\Pasupathi\pivotvlsi\truth_table\chromedriver-win64\chromedriver.exe';
my @प्रक्रियाः;

sub द्वार_सक्रियम् {
    my ($द्वारम्) = @_;
    my $संयोगः = IO::Socket::INET->new(PeerAddr => '127.0.0.1', PeerPort => $द्वारम्, Proto => 'tcp', Timeout => 0.5);
    if ($संयोगः) { close($संयोगः); return 1; }
    return 0;
}

sub द्वार_प्रतीक्षा {
    my ($द्वारम्, $नाम) = @_;
    for (1..25) {
        return 1 if द्वार_सक्रियम्($द्वारम्);
        sleep(0.4);
    }
    die "$नाम did not become ready on port $द्वारम्\n";
}

$ENV{NO_PROXY}    = '127.0.0.1,localhost';
$ENV{HTTP_PROXY}  = '';
$ENV{HTTPS_PROXY} = '';

if (!द्वार_सक्रियम्($विभाग_http)) {
    my $pid = system(1, 'python', '-m', 'http.server', $विभाग_http, '--directory', $मूलमार्गः);
    push @प्रक्रियाः, $pid if $pid;
    द्वार_प्रतीक्षा($विभाग_http, 'HTTP server');
}

if (!द्वार_सक्रियम्($विभाग_sel)) {
    my $pid = system(1, $क्रोमचालकः, "--port=$विभाग_sel", '--url-base=/wd/hub');
    push @प्रक्रियाः, $pid if $pid;
    द्वार_प्रतीक्षा($विभाग_sel, 'ChromeDriver');
}

END {
    for my $pid (@प्रक्रियाः) {
        if ($^O eq 'MSWin32') {
            system("taskkill /PID $pid /F /T >NUL 2>&1");
        } else {
            kill('TERM', $pid);
        }
    }
}

my $जालपता = $ENV{GUI_URL} || "http://localhost:$विभाग_http/scripts/gui/mcu_gui.html";
my @विकल्पाः = ('--window-size=1440,900');
push @विकल्पाः, '--headless=new' if $ENV{HEADLESS};

my $चालकः = Selenium::Remote::Driver->new_from_caps(
    remote_server_addr   => $ENV{SELENIUM_HOST} || '127.0.0.1',
    port                 => $विभाग_sel,
    desired_capabilities => {
        browserName => $ENV{SELENIUM_BROWSER} || 'chrome',
        'goog:chromeOptions' => {
            args => \@विकल्पाः,
        },
    },
);

$चालकः->get($जालपता);

# Helper: simulate HTML5 drop of a component onto #circuit-canvas
sub घटक_स्थापनम् {
    my ($प्रकारः, $x, $y) = @_;
    $चालकः->execute_script(q{
        const कैनवास = document.querySelector('#circuit-canvas');
        const सीमा = कैनवास.getBoundingClientRect();
        const dt = new DataTransfer();
        dt.setData('text/plain', arguments[0]);
        कैनवास.dispatchEvent(new DragEvent('drop', {
            bubbles: true, cancelable: true, dataTransfer: dt,
            clientX: सीमा.left + arguments[1], clientY: सीमा.top + arguments[2]
        }));
    }, $प्रकारः, $x, $y);
    विरामः();
}

# --- Group 0: Governance, Controls, Accessibility, Theme, Sidebar, Toolbar ---
like($चालकः->get_title(), qr/Arduino Simulator/, 'GUI-TC-01: Page title is in English');
ok($चालकः->execute_script('return document.querySelector(".आरम्भ-बटन्").disabled === true;'), 'GUI-TC-19: Start disabled before firmware');
ok($चालकः->execute_script('return document.querySelector(".एकपद-बटन्").disabled === true;'), 'GUI-TC-19: Step disabled before firmware');
is(scalar(@{$चालकः->find_elements('#speed-select option', 'css')}), 4, 'GUI-TC-20: Speed selector has 4 options');

# GUI-TC-44, 45, 46: Accessibility (semantic controls, ARIA labels, aria-live status bar)
ok($चालकः->execute_script('return document.querySelectorAll("button, select, input").length >= 10;'), 'GUI-TC-44: Interactive controls use semantic focusable HTML elements');
ok($चालकः->execute_script('return document.querySelector(".आरम्भ-बटन्").getAttribute("aria-label") === "Start Simulation" && document.querySelector("[role=\'tablist\']").getAttribute("aria-label") === "Workspace tabs";'), 'GUI-TC-45: Controls and tablist expose English ARIA labels');
is($चालकः->execute_script('return document.querySelector(".स्थितिपट्टी").getAttribute("aria-live");'), 'polite', 'GUI-TC-46: Status bar announces updates via aria-live="polite"');

# GUI-TC-55 & GUI-TC-58: Full-width canvas layout & CSS custom properties
ok($चालकः->execute_script('return document.querySelector(".कैनवास-आवरणम्").getBoundingClientRect().width > 800;'), 'GUI-TC-55: Simulation canvas occupies primary viewport width');
ok($चालकः->execute_script('const s = getComputedStyle(document.documentElement); return s.getPropertyValue("--canvas-bg").trim().length > 0 && s.getPropertyValue("--text-primary").trim().length > 0;'), 'GUI-TC-58: Theme colors defined via CSS custom properties (--canvas-bg, --text-primary)');

# GUI-TC-74: Drag over canvas highlights drop zone and dragleave clears it
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const dt = new DataTransfer();
  c.dispatchEvent(new DragEvent("dragover", {bubbles:true, cancelable:true, dataTransfer:dt}));
  const on = c.classList.contains("ड्रॉप-लक्ष्य");
  c.dispatchEvent(new DragEvent("dragleave", {bubbles:true}));
  const off = !c.classList.contains("ड्रॉप-लक्ष्य");
  return on && off;
}), 'GUI-TC-74: Canvas shows drop highlight (.ड्रॉप-लक्ष्य) on dragover and clears on dragleave');

my $संग्रहाः = $चालकः->find_elements('.संग्रह-शीर्षम्', 'css');
is(scalar(@$संग्रहाः), 5, 'GUI-TC-87: Sidebar has 5 collapsible collections (Board, Input, Output, Sources, Connector)');
ok($चालकः->execute_script(q{
  const h = document.querySelector(".संग्रह-शीर्षम्[data-collection='board']");
  const l = document.querySelector(".संग्रह-सूचि[data-collection='board']");
  h.click(); const collapsed = l.classList.contains("संकुचित");
  h.click(); const expanded = !l.classList.contains("संकुचित");
  return collapsed && expanded;
}), 'GUI-TC-87: Clicking sidebar collection header toggles collapse/expand');
like($चालकः->execute_script('return document.querySelector(".घटक-कार्ड[data-type=\'wokwi-arduino-uno\']").dataset.tooltip;'), qr/Arduino Uno.*31 pins/, 'GUI-TC-89: Sidebar component card has English name and description tooltip');

# GUI-TC-163: Resizable sidebar via #sidebar-resizer (clamped 68px..100px)
ok($चालकः->execute_script(q{
  const sb = document.querySelector("#component-sidebar");
  const rz = document.querySelector("#sidebar-resizer");
  if (!sb || !rz) return false;
  const cursorOk = getComputedStyle(rz).cursor === "col-resize";
  rz.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 68}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 180}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  const maxW = parseInt(sb.style.width, 10);
  rz.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 100}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 10}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  const minW = parseInt(sb.style.width, 10);
  return cursorOk && maxW === 100 && minW === 68;
}), 'GUI-TC-163: Sidebar resizes via drag handle and clamps cleanly between 68px and 100px');
is(scalar(@{$चालकः->find_elements('.संग्रह-सूचि[data-collection="connector"] .तार-बटन्', 'css')}), 1, 'GUI-TC-115: Wire tool is in Connector sidebar');
like($चालकः->execute_script('return document.querySelector(".तार-बटन्").dataset.tooltip;'), qr/\bw\b/i, 'GUI-TC-115: Wire tooltip mentions w shortcut');
ok($चालकः->execute_script('const c = document.querySelector(".घटक-कार्ड"); return c.children.length === 1 && c.children[0].tagName.toLowerCase() === "svg";'), 'GUI-TC-88: Sidebar cards are SVG-only (no text)');
is(scalar(@{$चालकः->find_elements('#canvas-toolbar > .कैनवास-बटन्', 'css')}), 6, 'GUI-TC-90: Canvas toolbar shows 6 editing buttons (Select + Rotate CW/CCW + Zoom In/Out + Delete)');
ok($चालकः->execute_script(q{
  const im = document.querySelector("#import-ped-btn").getBoundingClientRect();
  const sv = document.querySelector("#save-ped-btn").getBoundingClientRect();
  const cs = document.querySelector("#check-save-btn").getBoundingClientRect();
  const v = document.querySelector("#view-menu-btn").getBoundingClientRect();
  const c = document.querySelector("#create-menu-btn").getBoundingClientRect();
  const s = document.querySelector("#select-btn").getBoundingClientRect();
  return im.width > 0 && sv.width > 0 && cs.width > 0 && v.width > 0 && c.width > 0 &&
         im.left < sv.left && sv.left < cs.left && cs.left < v.left && v.left < c.left && c.left < s.left;
}), 'GUI-TC-183: Import, Save, and Check & Save appear in order before View, Create, and Select in #canvas-toolbar');

# GUI-TC-195: Icon-only Check & Save, Save, Import buttons with tooltips & ERC check
ok($चालकः->execute_script(q{
  const btns = ["#check-save-btn", "#save-ped-btn", "#import-ped-btn"].map(id => document.querySelector(id));
  const iconOnly = btns.every(b => b && b.textContent.trim() === "" && b.querySelector("svg") && b.dataset.tooltip && b.title);
  btns[0].click();
  const toast = document.querySelector("#erc-toast");
  const dlg = document.querySelector("#save-ped-dialog");
  const checkRan = toast && !toast.hidden && /Check & Save:/i.test(toast.textContent) && !dlg.hidden;
  document.querySelector("#ped-cancel-btn").click();
  return iconOnly && checkRan && dlg.hidden;
}), 'GUI-TC-195: Check & Save, Save, and Import are icon-only with tooltips and Check & Save runs ERC check + opens Save dialog');

# GUI-TC-184 & GUI-TC-185: View menu Toolbar (default checked) and Highlight connectivity (default unchecked) checkboxes
ok($चालकः->execute_script(q{
  const vBtn = document.querySelector("#view-menu-btn");
  const tbChk = document.querySelector("#view-toolbar-chk");
  const connChk = document.querySelector("#view-connectivity-chk");
  const sb = document.querySelector("#component-sidebar");
  const rz = document.querySelector("#sidebar-resizer");
  const canvas = document.querySelector("#circuit-canvas");
  vBtn.click();
  const defaultsOk = tbChk.checked === true && !sb.hidden && connChk.checked === false && !canvas.classList.contains("सम्पर्क-प्रकाशनम्");
  // Uncheck Toolbar -> side toolbar and resizer actually disappear (display: none, width: 0)
  tbChk.click();
  const hiddenOk = tbChk.checked === false && sb.hidden && rz.hidden &&
                   getComputedStyle(sb).display === "none" && sb.getBoundingClientRect().width === 0 &&
                   getComputedStyle(rz).display === "none" && rz.getBoundingClientRect().width === 0;
  // Re-check Toolbar -> side toolbar restores visibly (width >= 60)
  tbChk.click();
  const shownOk = tbChk.checked === true && !sb.hidden && !rz.hidden &&
                  getComputedStyle(sb).display !== "none" && sb.getBoundingClientRect().width >= 60;
  // Check Highlight connectivity -> canvas highlights connectivity
  connChk.click();
  const hlOn = connChk.checked === true && canvas.classList.contains("सम्पर्क-प्रकाशनम्");
  connChk.click();
  const hlOff = connChk.checked === false && !canvas.classList.contains("सम्पर्क-प्रकाशनम्");
  vBtn.click(); // close View menu
  return defaultsOk && hiddenOk && shownOk && hlOn && hlOff;
}), 'GUI-TC-184 & GUI-TC-185: View menu Toolbar checkbox (default checked) toggles sidebar and Highlight connectivity (default unchecked) toggles connectivity highlight');

# --- Group 1: Drag-and-Drop, Multi-Board & Pin Verification ---
घटक_स्थापनम्('wokwi-arduino-uno', 240, 140);
घटक_स्थापनम्('wokwi-arduino-uno', 1100, 500);
is(scalar(@{$चालकः->find_elements('.कैनवास-घटकम्[data-type="wokwi-arduino-uno"]', 'css')}), 2, 'GUI-TC-111: Two Arduino Uno boards placed on canvas');
ok($चालकः->execute_script(q{
  const b2 = document.querySelectorAll(".कैनवास-घटकम्[data-type='wokwi-arduino-uno']")[1];
  return parseInt(b2.style.left, 10) > 600 && parseInt(b2.style.top, 10) > 300;
}), 'GUI-TC-128: Board can be placed anywhere on the canvas (e.g. far right/bottom)');

my $पिन_संख्या = $चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\']").querySelectorAll(".पिन").length;');
is($पिन_संख्या, 31, 'GUI-TC-83: Arduino Uno has 31 GPIO/power/analog pins');
ok($चालकः->execute_script('return !!document.querySelector(".पिन[data-pin=\'D13\']");'), 'GUI-TC-84: Pin D13 has data-pin attribute');
ok($चालकः->execute_script(q{
  const पिनाः = [...document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno']").querySelectorAll(".पिन")];
  const ऊर्ध्व = पिनाः.slice(0, 18);
  const अधः = पिनाः.slice(18, 31);
  for (const समूहः of [ऊर्ध्व, अधः]) {
    for (let i = 1; i < समूहः.length; i++) {
      const d = parseFloat(समूहः[i].getAttribute("cx")) - parseFloat(समूहः[i-1].getAttribute("cx"));
      if (Math.abs(d - 40) > 0.5) return false;
    }
  }
  return true;
}), 'GUI-TC-117: All 18 top and 13 bottom Arduino Uno pins are uniformly equidistant (40px)');
ok($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\']").querySelectorAll("text").length >= 31;'), 'GUI-TC-118: Every board pin has a visible name marking');
ok($चालकः->execute_script('const t = [...document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\']").querySelectorAll("text")].find(e => e.textContent === "D13"); return t && parseFloat(t.getAttribute("font-size")) >= 11;'), 'GUI-TC-122: Board pin marking text is >= 11px');

ok($चालकः->execute_script('const p = document.querySelector(".पिन"); return p.getAttribute("fill") === "#C8A415" && p.getAttribute("stroke") === "#7A6300";'), 'GUI-TC-81: Pins render with high-contrast gold fill (#C8A415) and dark brown stroke (#7A6300)');
घटक_स्थापनम्('wokwi-led', 260, 400);
is($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").querySelectorAll(".पिन").length;'), 2, 'GUI-TC-85: LED has 2 pins (A, K)');
like($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").textContent;'), qr/A\+.*K-/s, 'GUI-TC-85: LED has A+ and K- labels');

घटक_स्थापनम्('wokwi-pushbutton', 400, 400);
is($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-pushbutton\']").querySelectorAll(".पिन").length;'), 2, 'GUI-TC-86: Push Button has 2 pins (1, 2)');
like($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-pushbutton\']").textContent;'), qr/1.*2/s, 'GUI-TC-86: Push Button has 1 and 2 pin labels');

# --- Group 2: Strict Wire Mode (w), Crosshair, Waypoints, Solder Dot, Escape, Delete Mode, Group Move ---
# GUI-TC-131: Clicking a pin in normal mode does NOT start a wire
$चालकः->execute_script('document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\'] .पिन[data-pin=\'D13\']").dispatchEvent(new MouseEvent("click", {bubbles:true}));');
ok($चालकः->execute_script('return !document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");'), 'GUI-TC-131: Pin click in normal mode does not start a wire');

$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
ok($चालकः->execute_script('return document.querySelector("#circuit-canvas").classList.contains("तार-सक्रिय");'), 'GUI-TC-116: Pressing w activates wire mode');
is($चालकः->execute_script('return getComputedStyle(document.querySelector("#circuit-canvas")).cursor;'), 'crosshair', 'GUI-TC-132: Cursor is crosshair in wire mode');

$चालकः->execute_script('document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\'] .पिन[data-pin=\'D13\']").dispatchEvent(new MouseEvent("click", {bubbles:true}));');
ok($चालकः->execute_script('return document.querySelectorAll(".पिन.संकेत-उपलब्ध").length > 0;'), 'GUI-TC-100: Clicking source pin shows green connection hints');
ok($चालकः->execute_script('return !!document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");'), 'GUI-TC-119: Wire preview polyline anchors at source pin');

# Paste 2 off-grid waypoints on empty canvas (should snap to 10px half-grid), then click target pin
$चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const r = c.getBoundingClientRect();
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + 203, clientY: r.top + 187}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + 244, clientY: r.top + 223}));
});
$चालकः->execute_script('document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\'] .पिन[data-pin=\'A\']").dispatchEvent(new MouseEvent("click", {bubbles:true}));');
is($चालकः->execute_script('return document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;'), 1, 'GUI-TC-97: Wire created as SVG <polyline> between D13 and LED A');
is($चालकः->execute_script('return document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("stroke");'), '#000000', 'GUI-TC-124: Permanent wire is solid black (#000000)');
ok($चालकः->execute_script('return document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points").trim().split(/\s+/).length >= 4;'), 'GUI-TC-120: Committed wire includes source + waypoints + target');
ok($चालकः->execute_script(q{
  const pts = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  return (Math.round(pts[1][0]) % 10 === 0 || Math.round(pts[1][1]) % 10 === 0) &&
         (Math.round(pts[2][0]) % 10 === 0 || Math.round(pts[2][1]) % 10 === 0);
}), 'GUI-TC-145: Wire waypoints snap to 10px half-grid (dot or 1/2 dot distance)');
ok($चालकः->execute_script(q{
  const pts = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  for (let i = 1; i < pts.length; i++) {
    const dx = Math.abs(pts[i][0] - pts[i-1][0]);
    const dy = Math.abs(pts[i][1] - pts[i-1][1]);
    if (dx > 0.5 && dy > 0.5) return false;
  }
  return true;
}), 'GUI-TC-123: Every wire segment is strictly 0 deg (horizontal) or 90 deg (vertical)');

# GUI-TC-149: Connecting wire to target pin automatically exits Wire mode back to Select mode
ok($चालकः->execute_script('return !document.querySelector("#circuit-canvas").classList.contains("तार-सक्रिय");'), 'GUI-TC-149: Completing wire to target pin automatically exits Wire mode');
is($चालकः->find_element('#status-mode', 'css')->get_text(), 'Mode: Select', 'GUI-TC-149: Status bar returns to Mode: Select after wire connects');
विरामः();

# GUI-TC-125 & GUI-TC-129: Re-enter wire mode, start wire from D12, route down then horizontally into first wire's vertical segment (true 3-direction T-junction)
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
$चालकः->execute_script('document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\'] .पिन[data-pin=\'D12\']").dispatchEvent(new MouseEvent("click", {bubbles:true}));');
$चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const r = c.getBoundingClientRect();
  const d12 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D12']").getBoundingClientRect();
  const pts = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  const [jx, jy] = pts[2];
  // Go down to jy first, then left to jx (meets wire 1 perpendicularly at a 3-way T-junction)
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: d12.left + d12.width/2, clientY: r.top + jy}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + jx, clientY: r.top + jy}));
});
ok($चालकः->execute_script('return !document.querySelector("#circuit-canvas").classList.contains("तार-सक्रिय");'), 'GUI-TC-149: Connecting wire to existing wire (T-junction) automatically exits Wire mode');
ok($चालकः->execute_script('return !document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन") && document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length === 2;'), 'GUI-TC-125: Committed wire stays permanent and preview is cleared');
ok($चालकः->execute_script('return document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः").length >= 1;'), 'GUI-TC-129: Solder dot renders at 3-wire T-junction');
विरामः();

# GUI-TC-121: Verify Escape exits wire mode
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));');
ok($चालकः->execute_script('return !document.querySelector("#circuit-canvas").classList.contains("तार-सक्रिय");'), 'GUI-TC-121: Pressing Escape exits wire mode back to normal mode');

# GUI-TC-140 & GUI-TC-144: Pin proximity snap on BOTH source pin start and target pin connect (exact pin center + preview cleared)
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const cr = c.getBoundingClientRect();
  const before = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;
  const p1 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D11~']").getBoundingClientRect();
  const p2 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-pushbutton'] .पिन[data-pin='1']").getBoundingClientRect();
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: p1.left + 12, clientY: p1.top - 8}));
  const started = !!document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: p2.left + 10, clientY: p2.top - 10}));
  const previewCleared = !document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");
  const wires = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)");
  const lastWire = wires[wires.length - 1];
  const pts = lastWire.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  const [endX, endY] = pts[pts.length - 1];
  const targetX = (p2.left + p2.width / 2) - cr.left;
  const targetY = (p2.top + p2.height / 2) - cr.top;
  const snappedToTarget = Math.hypot(endX - targetX, endY - targetY) <= 2;
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  return started && previewCleared && wires.length === before + 1 && snappedToTarget;
}), 'GUI-TC-140 & GUI-TC-144: Clicking within 20px of source and target pins snaps exact endpoints and finishes wire');

# GUI-TC-146: Connect second end within 20px (18px offset) to a different pin on the SAME board (D2 -> GND)
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const cr = c.getBoundingClientRect();
  const before = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;
  const p1 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D2']").getBoundingClientRect();
  const p2 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='GND']").getBoundingClientRect();
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: p1.left + p1.width/2 + 12, clientY: p1.top + p1.height/2 - 12}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: p2.left + p2.width/2 + 18, clientY: p2.top + p2.height/2}));
  const wires = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)");
  const exited = !c.classList.contains("तार-सक्रिय");
  const lastWire = wires[wires.length - 1];
  const pts = lastWire.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  const [endX, endY] = pts[pts.length - 1];
  const targetX = (p2.left + p2.width / 2) - cr.left;
  const targetY = (p2.top + p2.height / 2) - cr.top;
  return exited && wires.length === before + 1 && Math.hypot(endX - targetX, endY - targetY) <= 2;
}), 'GUI-TC-146: Clicking 18px from a different pin on the same board snaps second end and exits Wire mode');

# GUI-TC-151: Connect wire from A2 to A3 on the same Arduino Uno board
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const cr = c.getBoundingClientRect();
  const before = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;
  const a2 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='A2']");
  const a3 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='A3']");
  const r2 = a2.getBoundingClientRect(), r3 = a3.getBoundingClientRect();
  a2.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r2.left + r2.width/2, clientY: r2.top + r2.height/2 + 20}));
  a3.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  const wires = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)");
  const exited = !c.classList.contains("तार-सक्रिय");
  const lastWire = wires[wires.length - 1];
  const pts = lastWire.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  const [sx, sy] = pts[0], [ex, ey] = pts[pts.length - 1];
  const startOk = Math.hypot(sx - ((r2.left + r2.width/2) - cr.left), sy - ((r2.top + r2.height/2) - cr.top)) <= 2;
  const endOk = Math.hypot(ex - ((r3.left + r3.width/2) - cr.left), ey - ((r3.top + r3.height/2) - cr.top)) <= 2;
  return exited && wires.length === before + 1 && startOk && endOk;
}), 'GUI-TC-151: Wire connects A2 to A3 orthogonally on the same Arduino Uno and exits Wire mode');
विरामः();

# GUI-TC-152: Connect D5~, D6~, D7, and D8 together on a shared bus and verify T-junction solder dots
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const cr = c.getBoundingClientRect();
  const pin = (n) => document.querySelector(`.कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='${n}']`);
  const d5 = pin('D5~'), d6 = pin('D6~'), d7 = pin('D7'), d8 = pin('D8');
  const r5 = d5.getBoundingClientRect(), r6 = d6.getBoundingClientRect(), r7 = d7.getBoundingClientRect();
  const wMode = () => document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  // 1. Wire D5~ -> up 30px -> D8 (creates horizontal bus 30px above D5~..D8, separate from D2->GND at 20px)
  wMode();
  d5.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r5.left + r5.width/2, clientY: r5.top + r5.height/2 - 30}));
  d8.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  // 2. Wire D6~ -> up 30px onto bus (T-junction 1)
  wMode();
  d6.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r6.left + r6.width/2, clientY: r6.top + r6.height/2 - 30}));
  // 3. Wire D7 -> up 30px onto bus (T-junction 2)
  wMode();
  d7.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r7.left + r7.width/2, clientY: r7.top + r7.height/2 - 30}));
  // Verify solder dots exist at both D6~ and D7 bus junctions
  const dots = [...document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः")].map(d => [parseFloat(d.getAttribute("cx")), parseFloat(d.getAttribute("cy"))]);
  const j6x = (r6.left + r6.width/2) - cr.left, j6y = (r6.top + r6.height/2 - 30) - cr.top;
  const j7x = (r7.left + r7.width/2) - cr.left, j7y = (r7.top + r7.height/2 - 30) - cr.top;
  const hasDot6 = dots.some(([x, y]) => Math.hypot(x - j6x, y - j6y) <= 4);
  const hasDot7 = dots.some(([x, y]) => Math.hypot(x - j7x, y - j7y) <= 4);
  return hasDot6 && hasDot7 && !c.classList.contains("तार-सक्रिय");
}), 'GUI-TC-152: Connecting D5~, D6~, D7, and D8 together renders T-junction solder dots at D6~ and D7 junctions');
विरामः();

# GUI-TC-153: Originate wire from a free point on an existing wire (solder dot) & reject originating from an existing 3-wire junction
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const cr = c.getBoundingClientRect();
  const pin = (n) => document.querySelector(`.कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='${n}']`);
  const d4 = pin('D4'), d5 = pin('D5~'), d6 = pin('D6~');
  const r5 = d5.getBoundingClientRect(), r6 = d6.getBoundingClientRect();
  const wMode = () => document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  // 1. Originate from midpoint of D5~..D6~ bus (30px above board), route UP 10px (true T-junction) and connect to D4
  const midClientX = (r5.left + r5.width/2 + r6.left + r6.width/2) / 2;
  const busClientY = r5.top + r5.height/2 - 30;
  wMode();
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: midClientX, clientY: busClientY}));
  const startedFromWire = !!document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: midClientX, clientY: busClientY - 10}));
  d4.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  const exited = !c.classList.contains("तार-सक्रिय");
  const dots = [...document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः")].map(d => [parseFloat(d.getAttribute("cx")), parseFloat(d.getAttribute("cy"))]);
  const mx = midClientX - cr.left, my = busClientY - cr.top;
  const hasOriginDot = dots.some(([x, y]) => Math.hypot(x - mx, y - my) <= 4);
  // 2. Attempt to originate from D6~'s existing 3-wire junction (must be rejected)
  wMode();
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r6.left + r6.width/2, clientY: busClientY}));
  const rejectedAt3Way = !document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  return startedFromWire && exited && hasOriginDot && rejectedAt3Way;
}), 'GUI-TC-153: Wire can originate from a free point on an existing wire (with solder dot) and is rejected at a 3-wire junction');

# GUI-TC-130: Attempting to terminate a 4th wire at an existing 3-wire solder dot junction is rejected
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const d6 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D6~']");
  const d9 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D9~']");
  const r6 = d6.getBoundingClientRect();
  const r9 = d9.getBoundingClientRect();
  const busY = r6.top + r6.height/2 - 30;
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  d9.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  const w = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")].pop();
  const beforePts = w.getAttribute("points").trim().split(/\s+/).length;
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r9.left + r9.width/2, clientY: busY}));
  const midPts = w.getAttribute("points").trim().split(/\s+/).length;
  // Click directly on D6~'s existing 3-wire junction at busY (must be rejected)
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r6.left + r6.width/2, clientY: busY}));
  const afterPts = w.getAttribute("points").trim().split(/\s+/).length;
  const stillActive = c.classList.contains("तार-सक्रिय");
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  return beforePts === 2 && midPts === 3 && afterPts === 3 && stillActive;
}), 'GUI-TC-130: Terminating a 4th wire at an existing 3-wire solder dot junction is rejected');

# GUI-TC-156: Solder dot renders at D8 top T-junction when an extending wire meets D8's corner (3 distinct outgoing directions)
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const cr = c.getBoundingClientRect();
  const d8 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D8']");
  const r8 = d8.getBoundingClientRect();
  const j8x = (r8.left + r8.width/2) - cr.left;
  const j8y = (r8.top + r8.height/2 - 30) - cr.top;
  // Originate a wire from D8's top corner going right (+40px), creating a 3-way T-junction (left, right, down) at D8 top
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r8.left + r8.width/2, clientY: r8.top + r8.height/2 - 30}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r8.left + r8.width/2 + 40, clientY: r8.top + r8.height/2 - 30}));
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  const dots = [...document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः")].map(d => [parseFloat(d.getAttribute("cx")), parseFloat(d.getAttribute("cy"))]);
  return dots.some(([x, y]) => Math.hypot(x - j8x, y - j8y) <= 4);
}), 'GUI-TC-156: Solder dot renders at D8 top T-junction when another wire extends from D8 top corner');

# GUI-TC-157: No spurious solder dot on any straight single wire or 2-direction L-corner (every solder dot has exactly 3 outgoing directions)
ok($चालकः->execute_script(q{
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")].map(w =>
    w.getAttribute("points").trim().split(/\s+/).filter(Boolean).map(p => p.split(",").map(Number))
  );
  const dots = [...document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः")];
  if (!dots.length) return false;
  const tol = 6;
  return dots.every(d => {
    const x = parseFloat(d.getAttribute("cx")), y = parseFloat(d.getAttribute("cy"));
    const dirs = new Set();
    for (const pts of wires) {
      for (let j = 1; j < pts.length; j++) {
        const [x1, y1] = pts[j-1], [x2, y2] = pts[j];
        if (Math.abs(y1 - y2) <= tol && Math.abs(y - y1) <= tol) {
          const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
          if (x >= minX - tol && x <= maxX + tol) {
            if (minX < x - tol) dirs.add("L");
            if (maxX > x + tol) dirs.add("R");
          }
        } else if (Math.abs(x1 - x2) <= tol && Math.abs(x - x1) <= tol) {
          const minY = Math.min(y1, y2), maxY = Math.max(y1, y2);
          if (y >= minY - tol && y <= maxY + tol) {
            if (minY < y - tol) dirs.add("U");
            if (maxY > y + tol) dirs.add("D");
          }
        }
      }
    }
    return dirs.size === 3;
  });
}), 'GUI-TC-157: Every rendered solder dot sits at a true 3-direction T-junction (no dot on single straight wires or corners)');
विरामः();

# GUI-TC-158: 20px orthogonal pin lead-out before any bend & no wire-to-wire junction / solder dot strictly within 20px of any object
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const comps = [...document.querySelectorAll(".कैनवास-घटकम्")].map(el => ({
    x: parseInt(el.style.left, 10) || 0,
    y: parseInt(el.style.top, 10) || 0,
    w: parseFloat(el.getAttribute("width")) || 0,
    h: parseFloat(el.getAttribute("height")) || 0
  }));
  const dots = [...document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः")];
  const noDotNearObj = dots.every(d => {
    const x = parseFloat(d.getAttribute("cx")), y = parseFloat(d.getAttribute("cy"));
    return !comps.some(o => x > o.x - 20 && x < o.x + o.w + 20 && y > o.y - 20 && y < o.y + o.h + 20);
  });
  // Verify every wire endpoint anchored to a pin has >= 20px orthogonal lead-out before bending
  const pins = [...document.querySelectorAll(".कैनवास-घटकम् .पिन")].map(p => {
    const comp = p.closest(".कैनवास-घटकम्");
    return [(parseInt(comp.style.left, 10) || 0) + parseFloat(p.getAttribute("cx")), (parseInt(comp.style.top, 10) || 0) + parseFloat(p.getAttribute("cy"))];
  });
  const isPin = ([x, y]) => pins.some(([px, py]) => Math.hypot(x - px, y - py) <= 2);
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  const leadsOk = wires.every(w => {
    const pts = w.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
    if (pts.length < 2) return false;
    const dStart = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
    const dEnd = Math.hypot(pts[pts.length-1][0] - pts[pts.length-2][0], pts[pts.length-1][1] - pts[pts.length-2][1]);
    return (!isPin(pts[0]) || dStart >= 19.5) && (!isPin(pts[pts.length-1]) || dEnd >= 19.5);
  });
  // Attempt to originate a wire at 10px above board midpoint (between D5~ and D6~, >20px from pins but <20px from object -> must be rejected)
  const d5 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D5~']").getBoundingClientRect();
  const d6 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D6~']").getBoundingClientRect();
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: (d5.left + d5.width/2 + d6.left + d6.width/2) / 2, clientY: d6.top + d6.height/2 - 10}));
  const rejectedNearObj = !document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  return noDotNearObj && leadsOk && rejectedNearObj;
}), 'GUI-TC-158: Every pin has >= 20px orthogonal lead-out and no wire junction/solder dot is allowed within 20px of any object');

# GUI-TC-154: Canvas and wire area auto-expand when wire goes beyond initial 2400x1600 bounds
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const cr = c.getBoundingClientRect();
  const d3 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='D3~']");
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  d3.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  // Route horizontally past 2400px, then vertically past 1600px
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: cr.left + 2500, clientY: cr.top + 40}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: cr.left + 2500, clientY: cr.top + 1700}));
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  const w = parseInt(c.style.minWidth, 10) || 0;
  const h = parseInt(c.style.minHeight, 10) || 0;
  return w > 2500 && h > 1700 && w % 20 === 0 && h % 20 === 0;
}), 'GUI-TC-154: Canvas and wire area auto-expand cleanly when wire extends beyond initial 2400x1600 bounds');
विरामः();

# GUI-TC-141: Select button in toolbar exits Wire mode into Select mode
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
$चालकः->find_element('#select-btn', 'css')->click();
is($चालकः->find_element('#status-mode', 'css')->get_text(), 'Mode: Select', 'GUI-TC-141: Select button switches tool to Mode: Select');

# GUI-TC-142: Wire cannot go backward (180 deg reversal rejected)
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));');
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const r = c.getBoundingClientRect();
  document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno'] .पिन[data-pin='A5']").dispatchEvent(new MouseEvent("click", {bubbles:true}));
  const w = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)");
  const active = w[w.length - 1];
  const pts0 = active.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  const tip = pts0[pts0.length - 1];
  // Go right (+80px) from A5's 20px bottom stub in open space, then attempt 180 deg backward reversal (+40px)
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + tip[0] + 80, clientY: r.top + tip[1]}));
  const afterFwd = active.getAttribute("points").trim().split(/\s+/).length;
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + tip[0] + 40, clientY: r.top + tip[1]}));
  const afterBack = active.getAttribute("points").trim().split(/\s+/).length;
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  return afterFwd === pts0.length + 1 && afterBack === afterFwd;
}), 'GUI-TC-142: Wire cannot go backward (180 deg reversal rejected)');

# GUI-TC-143: Group move selected wires together
ok($चालकः->execute_script(q{
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")].slice(0, 2);
  const b0 = wires[0].getAttribute("points"), b1 = wires[1].getAttribute("points");
  wires.forEach(w => w.classList.add("चयनित-तार"));
  wires[0].dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 200, clientY: 200}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 240, clientY: 220}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  return wires[0].getAttribute("points") !== b0 && wires[1].getAttribute("points") !== b1;
}), 'GUI-TC-143: Group move moves all selected wires together');

# GUI-TC-148: End-to-end wire lifecycle (all committed wires are solid black orthogonal polylines)
ok($चालकः->execute_script(q{
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  if (!wires.length) return false;
  return wires.every(w => {
    const stroke = w.getAttribute("stroke") || getComputedStyle(w).stroke;
    const isBlack = stroke === "#000000" || stroke === "rgb(0, 0, 0)";
    const pts = w.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
    let ortho = pts.length >= 2;
    for (let i = 1; i < pts.length; i++) {
      if (Math.abs(pts[i][0] - pts[i-1][0]) > 1 && Math.abs(pts[i][1] - pts[i-1][1]) > 1) ortho = false;
    }
    return isBlack && ortho;
  });
}), 'GUI-TC-148: All committed wires on canvas are solid black (#000000) strict 0/90 orthogonal polylines');

# GUI-TC-136: Move wire on canvas in Select/Normal mode
ok($चालकः->execute_script(q{
  const w = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)");
  const before = w.getAttribute("points");
  w.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 200, clientY: 200}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 240, clientY: 220}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  return w.getAttribute("points") !== before;
}), 'GUI-TC-136: Committed wire can be dragged and moved in Select mode');

# GUI-TC-137 & GUI-TC-138: Virtuoso status bar mode & live (X, Y) coordinates
is($चालकः->find_element('#status-mode', 'css')->get_text(), 'Mode: Select', 'GUI-TC-137: Status bar shows Mode: Select in normal mode');
$चालकः->execute_script('const c = document.querySelector("#circuit-canvas"); const r = c.getBoundingClientRect(); c.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: r.left + 123, clientY: r.top + 45}));');
like($चालकः->find_element('#status-coords', 'css')->get_text(), qr/X:\s*12[234],\s*Y:\s*4[456]/, 'GUI-TC-138: Status bar updates live (X, Y) canvas coordinates');

# GUI-TC-133 & GUI-TC-134: Delete mode with scissors cursor
$चालकः->execute_script('document.querySelectorAll(".चयनित, .चयनित-तार").forEach(e=>e.classList.remove("चयनित","चयनित-तार"));');
$चालकः->find_element('#delete-btn', 'css')->click();
ok($चालकः->execute_script('return document.querySelector("#circuit-canvas").classList.contains("हटाओ-सक्रिय");'), 'GUI-TC-133: Delete button activates delete mode');
like($चालकः->execute_script('return getComputedStyle(document.querySelector("#circuit-canvas")).cursor;'), qr/svg\+xml/, 'GUI-TC-133: Delete mode sets scissors SVG cursor');
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));');
ok($चालकः->execute_script('return !document.querySelector("#circuit-canvas").classList.contains("हटाओ-सक्रिय");'), 'GUI-TC-133: Escape exits delete mode');

# GUI-TC-135: Multi-select group move (select LED + Push Button, drag LED by 20px-grid delta, both move snapped to 20px dots)
ok($चालकः->execute_script(q{
  const led = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-led']");
  const btn = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-pushbutton']");
  const l0 = parseInt(led.style.left, 10), b0 = parseInt(btn.style.left, 10);
  led.classList.add("चयनित"); btn.classList.add("चयनित");
  led.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 100, clientY: 100}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 160, clientY: 140}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  const l1 = parseInt(led.style.left, 10), b1 = parseInt(btn.style.left, 10);
  return l1 === l0 + 60 && b1 === b0 + 60 && l1 % 20 === 0 && b1 % 20 === 0;
}), 'GUI-TC-135: Multi-select group move moves all selected items together snapped to 20px dot grid');

# GUI-TC-147: Grid-aligned placement on 20px canvas dots (with >= 40px top/left clearance)
ok($चालकः->execute_script(q{
  const comps = [...document.querySelectorAll(".कैनवास-घटकम्")];
  return comps.length > 0 && comps.every(el => {
    const l = parseInt(el.style.left, 10);
    const t = parseInt(el.style.top, 10);
    return l >= 40 && t >= 40 && l % 20 === 0 && t % 20 === 0;
  });
}), 'GUI-TC-147: All placed and dragged components snap to 20px canvas dots with >= 40px clearance');

# GUI-TC-150: Every pin on every component (Arduino Uno, LED, Push Button) lands on a 20px dot or 10px half-dot
ok($चालकः->execute_script(q{
  const pins = [...document.querySelectorAll(".कैनवास-घटकम् .पिन")];
  return pins.length > 0 && pins.every(p => {
    const comp = p.closest(".कैनवास-घटकम्");
    const absX = (parseInt(comp.style.left, 10) || 0) + parseFloat(p.getAttribute("cx"));
    const absY = (parseInt(comp.style.top, 10) || 0) + parseFloat(p.getAttribute("cy"));
    return Math.round(absX) % 10 === 0 && Math.round(absY) % 10 === 0;
  });
}), 'GUI-TC-150: Every pin on Arduino Uno, LED, and Push Button aligns to canvas dot (20px) or half-dot (10px)');

# GUI-TC-155: No component overlaps or sits within 50px of any other component on canvas
ok($चालकः->execute_script(q{
  const comps = [...document.querySelectorAll(".कैनवास-घटकम्")].map(el => ({
    x: parseInt(el.style.left, 10) || 0,
    y: parseInt(el.style.top, 10) || 0,
    w: parseFloat(el.getAttribute("width")) || 0,
    h: parseFloat(el.getAttribute("height")) || 0
  }));
  for (let i = 0; i < comps.length; i++) {
    for (let j = i + 1; j < comps.length; j++) {
      const a = comps[i], b = comps[j];
      const tooClose = a.x < b.x + b.w + 50 && a.x + a.w + 50 > b.x && a.y < b.y + b.h + 50 && a.y + a.h + 50 > b.y;
      if (tooClose) return false;
    }
  }
  return comps.length >= 2;
}), 'GUI-TC-155: All components on canvas maintain >= 50px clearance with zero overlap');

# GUI-TC-98 & GUI-TC-99: Connected wire updates endpoints when LED moves or rotates
ok($चालकः->execute_script(q{
  const w = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)");
  const before = w.getAttribute("points");
  const led = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-led']");
  document.querySelectorAll(".कैनवास-घटकम्").forEach(e => e.classList.remove("चयनित"));
  led.classList.add("चयनित");
  led.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 100, clientY: 100}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 120, clientY: 100}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  return w.getAttribute("points") !== before;
}), 'GUI-TC-98: Connected wire updates endpoints when component moves');

# --- Group 3: Rotate CW/CCW, Wire Delete & Delete Cascade ---
$चालकः->execute_script('document.querySelectorAll(".कैनवास-घटकम्").forEach(e=>e.classList.remove("चयनित")); document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").classList.add("चयनित");');
my $पूर्वरोटेट = $चालकः->execute_script('return document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points");');
$चालकः->find_element('#rotate-btn', 'css')->click();
is($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").dataset.rotation;'), '90', 'GUI-TC-91: Rotate CW rotates LED to 90 deg');
isnt($चालकः->execute_script('return document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points");'), $पूर्वरोटेट, 'GUI-TC-99: Connected wire recalculates endpoints on component rotate');
$चालकः->find_element('#rotate-ccw-btn', 'css')->click();
is($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").dataset.rotation;'), '0', 'GUI-TC-96: Rotate CCW returns LED to 0 deg');

# GUI-TC-159: Post-move & post-rotate full rule audit (grid, 50px clearance, 0/90 ortho, 20px pin lead-outs, valid 3-dir solder dots outside <20px)
ok($चालकः->execute_script(q{
  const comps = [...document.querySelectorAll(".कैनवास-घटकम्")].map(el => ({
    x: parseInt(el.style.left, 10) || 0,
    y: parseInt(el.style.top, 10) || 0,
    w: parseFloat(el.getAttribute("width")) || 0,
    h: parseFloat(el.getAttribute("height")) || 0
  }));
  // 1. 20px dot grid + >=40px clearance
  const gridOk = comps.every(o => o.x >= 40 && o.y >= 40 && o.x % 20 === 0 && o.y % 20 === 0);
  // 2. >=50px component separation (no overlap)
  let sepOk = true;
  for (let i = 0; i < comps.length; i++) {
    for (let j = i + 1; j < comps.length; j++) {
      const a = comps[i], b = comps[j];
      if (a.x < b.x + b.w + 50 && a.x + a.w + 50 > b.x && a.y < b.y + b.h + 50 && a.y + a.h + 50 > b.y) sepOk = false;
    }
  }
  // 3. All wires solid black, strict 0/90 orthogonal, and >=20px pin lead-outs
  const pins = [...document.querySelectorAll(".कैनवास-घटकम् .पिन")].map(p => {
    const comp = p.closest(".कैनवास-घटकम्");
    return [(parseInt(comp.style.left, 10) || 0) + parseFloat(p.getAttribute("cx")), (parseInt(comp.style.top, 10) || 0) + parseFloat(p.getAttribute("cy"))];
  });
  const isPin = ([x, y]) => pins.some(([px, py]) => Math.hypot(x - px, y - py) <= 2);
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  const wirePtsList = wires.map(w => w.getAttribute("points").trim().split(/\s+/).filter(Boolean).map(p => p.split(",").map(Number)));
  const wiresOk = wires.every((w, idx) => {
    const stroke = w.getAttribute("stroke") || getComputedStyle(w).stroke;
    const isBlack = stroke === "#000000" || stroke === "rgb(0, 0, 0)";
    const pts = wirePtsList[idx];
    if (!isBlack || pts.length < 2) return false;
    for (let i = 1; i < pts.length; i++) {
      if (Math.abs(pts[i][0] - pts[i-1][0]) > 1 && Math.abs(pts[i][1] - pts[i-1][1]) > 1) return false;
    }
    const dStart = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
    const dEnd = Math.hypot(pts[pts.length-1][0] - pts[pts.length-2][0], pts[pts.length-1][1] - pts[pts.length-2][1]);
    return (!isPin(pts[0]) || dStart >= 19.5) && (!isPin(pts[pts.length-1]) || dEnd >= 19.5);
  });
  // 4. Every solder dot sits at a true 3-direction T-junction and outside <20px of every component
  const dots = [...document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः")];
  const tol = 6;
  const dotsOk = dots.every(d => {
    const x = parseFloat(d.getAttribute("cx")), y = parseFloat(d.getAttribute("cy"));
    if (comps.some(o => x > o.x - 19 && x < o.x + o.w + 19 && y > o.y - 19 && y < o.y + o.h + 19)) return false;
    const dirs = new Set();
    for (const pts of wirePtsList) {
      for (let j = 1; j < pts.length; j++) {
        const [x1, y1] = pts[j-1], [x2, y2] = pts[j];
        if (Math.abs(y1 - y2) <= tol && Math.abs(y - y1) <= tol) {
          const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
          if (x >= minX - tol && x <= maxX + tol) {
            if (minX < x - tol) dirs.add("L");
            if (maxX > x + tol) dirs.add("R");
          }
        } else if (Math.abs(x1 - x2) <= tol && Math.abs(x - x1) <= tol) {
          const minY = Math.min(y1, y2), maxY = Math.max(y1, y2);
          if (y >= minY - tol && y <= maxY + tol) {
            if (minY < y - tol) dirs.add("U");
            if (maxY > y + tol) dirs.add("D");
          }
        }
      }
    }
    return dirs.size === 3;
  });
  return gridOk && sepOk && wiresOk && dotsOk;
}), 'GUI-TC-159: After move and rotate, all grid, clearance, orthogonal, 20px lead-out, and solder-dot rules remain satisfied');

# GUI-TC-160: Clicking a wire crossing over an object selects ONLY that wire (not the object); clicking object body selects ONLY the object
ok($चालकः->execute_script(q{
  const uno = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno']");
  const ur = uno.getBoundingClientRect();
  // Wire 1 (D13 -> LED A) crosses vertically through the Arduino Uno body
  const wire = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)");
  // 1. First select Arduino Uno, then click the wire -> ONLY wire must be selected, NOT Uno
  uno.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: ur.left + 120, clientY: ur.top + 120}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  const unoSelectedFirst = uno.classList.contains("चयनित");
  // Verify #wire-layer sits above components (z-index > 0, pointer-events: stroke on polyline)
  const layerZ = parseInt(getComputedStyle(document.querySelector("#wire-layer")).zIndex, 10) || 0;
  const pe = getComputedStyle(wire).pointerEvents;
  wire.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: ur.left + 200, clientY: ur.top + 120}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  wire.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: ur.left + 200, clientY: ur.top + 120}));
  const onlyWireSelected = wire.classList.contains("चयनित-तार") && !uno.classList.contains("चयनित");
  // 2. Click anywhere on the Uno body -> ONLY Uno must be selected, wire selection cleared
  uno.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: ur.left + 80, clientY: ur.top + 140}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  const onlyObjSelected = uno.classList.contains("चयनित") && !wire.classList.contains("चयनित-तार");
  return unoSelectedFirst && layerZ >= 10 && pe === "stroke" && onlyWireSelected && onlyObjSelected;
}), 'GUI-TC-160: Clicking wire over object selects only the wire; clicking anywhere on object selects only the object');

# GUI-TC-161: Rotating an object whose rotated box would overlap/violate 50px clearance or 40px margin auto-nudges cleanly
ok($चालकः->execute_script(q{
  const uno1 = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-arduino-uno']");
  document.querySelectorAll(".कैनवास-घटकम्").forEach(e => e.classList.remove("चयनित"));
  uno1.classList.add("चयनित");
  const beforeL = parseInt(uno1.style.left, 10), beforeT = parseInt(uno1.style.top, 10);
  document.querySelector("#rotate-btn").click();
  const rot = uno1.dataset.rotation;
  const afterL = parseInt(uno1.style.left, 10), afterT = parseInt(uno1.style.top, 10);
  const w = parseFloat(uno1.getAttribute("width")), h = parseFloat(uno1.getAttribute("height"));
  // Rotated 90 deg bounding box around center
  const rx = afterL + (w - h) / 2, ry = afterT + (h - w) / 2, rw = h, rh = w;
  const others = [...document.querySelectorAll(".कैनवास-घटकम्")].filter(e => e !== uno1).map(el => ({
    x: parseInt(el.style.left, 10) || 0, y: parseInt(el.style.top, 10) || 0,
    w: parseFloat(el.getAttribute("width")) || 0, h: parseFloat(el.getAttribute("height")) || 0
  }));
  const clearOfOthers = others.every(o => !(rx < o.x + o.w + 50 && rx + rw + 50 > o.x && ry < o.y + o.h + 50 && ry + rh + 50 > o.y));
  const nudged = (afterL !== beforeL || afterT !== beforeT);
  // Rotate back to 0 deg so subsequent tests stay in baseline state
  document.querySelector("#rotate-ccw-btn").click();
  return rot === "90" && nudged && rx >= 40 && ry >= 40 && afterL % 20 === 0 && afterT % 20 === 0 && clearOfOthers;
}), 'GUI-TC-161: Rotating Arduino Uno auto-nudges onto 20px grid with >= 40px edge margin and >= 50px clearance from all other objects');

# GUI-TC-162, 164..173: Round 2-terminal Voltage Source (+/−), on-canvas label, Q dialog, Right-Click → Details, and GND
is(scalar(@{$चालकः->find_elements('.संग्रह-सूचि[data-collection="sources"] .घटक-कार्ड', 'css')}), 2, 'GUI-TC-162: Sources sidebar has Voltage Source and Ground (GND) symbols');
घटक_स्थापनम्('wokwi-vcc', 560, 400);
घटक_स्थापनम्('wokwi-gnd', 720, 400);

ok($चालकः->execute_script(q{
  const vcc = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-vcc']");
  const gnd = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-gnd']");
  if (!vcc || !gnd) return false;
  const hasCircle = !!vcc.querySelector("circle:not(.पिन)");
  const posPin = vcc.querySelector(".पिन[data-pin='+']");
  const negPin = vcc.querySelector(".पिन[data-pin='-']");
  const gndPin = gnd.querySelector(".पिन[data-pin='GND']");
  if (!hasCircle || !posPin || !negPin || !gndPin) return false;
  const vx = parseInt(vcc.style.left, 10), vy = parseInt(vcc.style.top, 10);
  const gx = parseInt(gnd.style.left, 10), gy = parseInt(gnd.style.top, 10);
  const posAligned = (vx + parseFloat(posPin.getAttribute("cx"))) % 20 === 0 && (vy + parseFloat(posPin.getAttribute("cy"))) % 20 === 0;
  const negAligned = (vx + parseFloat(negPin.getAttribute("cx"))) % 20 === 0 && (vy + parseFloat(negPin.getAttribute("cy"))) % 20 === 0;
  const gndAligned = (gx + parseFloat(gndPin.getAttribute("cx"))) % 20 === 0 && (gy + parseFloat(gndPin.getAttribute("cy"))) % 20 === 0;
  return posAligned && negAligned && gndAligned && vcc.textContent.includes("+") && vcc.textContent.includes("−");
}), 'GUI-TC-164: Round Voltage Source has circle body, +/− polarity markings, and 20px-aligned +/− terminals');

ok($चालकः->execute_script(q{
  const vcc = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-vcc']");
  const lbl = vcc.querySelector(".विभव-पाठः");
  const noTopbarInput = !document.querySelector("#canvas-toolbar input[type='number'], #canvas-toolbar #voltage-input");
  return lbl && lbl.textContent === "5V" && noTopbarInput;
}), 'GUI-TC-165: Non-editable voltage label (5V) displays near source and no voltage input exists in topbar');

# GUI-TC-169: Pressing Q with no Voltage Source selected does not open dialog
ok($चालकः->execute_script(q{
  document.querySelectorAll(".कैनवास-घटकम्").forEach(e => e.classList.remove("चयनित"));
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"q", bubbles:true}));
  return document.querySelector("#property-dialog").hidden === true;
}), 'GUI-TC-169: Pressing Q with no Voltage Source selected keeps properties dialog closed');

# GUI-TC-166 & 167: Select Voltage Source, press Q, update voltage to 3.3V and click Apply
ok($चालकः->execute_script(q{
  const vcc = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-vcc']");
  vcc.dispatchEvent(new MouseEvent("mousedown", {bubbles:true}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"q", bubbles:true}));
  const dlg = document.querySelector("#property-dialog");
  const inp = document.querySelector("#prop-voltage-input");
  const opened = !dlg.hidden && inp.value === "5";
  inp.value = "3.3";
  document.querySelector("#prop-apply-btn").click();
  return opened && dlg.hidden && vcc.dataset.voltage === "3.3" && vcc.querySelector(".विभव-पाठः").textContent === "3.3V";
}), 'GUI-TC-166 & GUI-TC-167: Pressing Q on selected Voltage Source opens dialog and Apply updates voltage to 3.3V');

# GUI-TC-168: Cancel in Properties dialog preserves existing voltage (3.3V)
ok($चालकः->execute_script(q{
  const vcc = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-vcc']");
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Q", bubbles:true}));
  const dlg = document.querySelector("#property-dialog");
  const inp = document.querySelector("#prop-voltage-input");
  inp.value = "12";
  document.querySelector("#prop-cancel-btn").click();
  return dlg.hidden && vcc.dataset.voltage === "3.3" && vcc.querySelector(".विभव-पाठः").textContent === "3.3V";
}), 'GUI-TC-168: Cancel in Properties dialog closes without changing voltage');

# GUI-TC-170 & 172: Right-click opens context menu with Details; clicking outside dismisses it
ok($चालकः->execute_script(q{
  const vcc = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-vcc']");
  const r = vcc.getBoundingClientRect();
  vcc.dispatchEvent(new MouseEvent("contextmenu", {bubbles:true, cancelable:true, clientX: r.left + 20, clientY: r.top + 20}));
  const menu = document.querySelector("#context-menu");
  const detailsBtn = document.querySelector("#ctx-details-btn");
  const opened = !menu.hidden && !detailsBtn.hidden && /Details/i.test(detailsBtn.textContent);
  document.body.dispatchEvent(new MouseEvent("click", {bubbles:true}));
  return opened && menu.hidden;
}), 'GUI-TC-170 & GUI-TC-172: Right-click opens context menu with Details and outside click dismisses it');

# GUI-TC-171: Right-click -> Details opens same Properties dialog and updates voltage to 9V
ok($चालकः->execute_script(q{
  const vcc = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-vcc']");
  const r = vcc.getBoundingClientRect();
  vcc.dispatchEvent(new MouseEvent("contextmenu", {bubbles:true, cancelable:true, clientX: r.left + 20, clientY: r.top + 20}));
  document.querySelector("#ctx-details-btn").click();
  const menu = document.querySelector("#context-menu");
  const dlg = document.querySelector("#property-dialog");
  const inp = document.querySelector("#prop-voltage-input");
  const opened = menu.hidden && !dlg.hidden && inp.value === "3.3";
  inp.value = "9";
  document.querySelector("#prop-apply-btn").click();
  return opened && dlg.hidden && vcc.dataset.voltage === "9" && vcc.querySelector(".विभव-पाठः").textContent === "9V";
}), 'GUI-TC-171: Right-click -> Details opens Properties dialog and updates voltage to 9V');

# GUI-TC-174: Decimal voltage label (5.1V) renders fully without clipping inside SVG
ok($चालकः->execute_script(q{
  const vcc = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-vcc']");
  vcc.dispatchEvent(new MouseEvent("mousedown", {bubbles:true}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"q", bubbles:true}));
  document.querySelector("#prop-voltage-input").value = "5.1";
  document.querySelector("#prop-apply-btn").click();
  const lbl = vcc.querySelector(".विभव-पाठः");
  const lr = lbl.getBoundingClientRect();
  const sr = vcc.getBoundingClientRect();
  const ov = getComputedStyle(vcc).overflow;
  // Restore 9V for GUI-TC-173 check
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"q", bubbles:true}));
  document.querySelector("#prop-voltage-input").value = "9";
  document.querySelector("#prop-apply-btn").click();
  return lbl.textContent === "9V" && lr.width > 20 && lr.right <= sr.right + 1 && ov === "visible";
}), 'GUI-TC-174: Decimal voltage label (5.1V) fits fully inside SVG without clipping (overflow: visible)');

# GUI-TC-173: Second Voltage Source holds independent voltage (5V vs 9V) and +/− terminals wire cleanly
घटक_स्थापनम्('wokwi-vcc', 560, 560);
ok($चालकः->execute_script(q{
  const srcs = [...document.querySelectorAll(".कैनवास-घटकम्[data-type='wokwi-vcc']")];
  const gnd = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-gnd']");
  if (srcs.length < 2) return false;
  const indep = srcs[0].dataset.voltage === "9" && srcs[1].dataset.voltage === "5";
  const before = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  srcs[0].querySelector(".पिन[data-pin='-']").dispatchEvent(new MouseEvent("click", {bubbles:true}));
  gnd.querySelector(".पिन[data-pin='GND']").dispatchEvent(new MouseEvent("click", {bubbles:true}));
  const after = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;
  return indep && after === before + 1 && !document.querySelector("#circuit-canvas").classList.contains("तार-सक्रिय");
}), 'GUI-TC-173: Multiple Voltage Sources keep independent voltages and +/− terminals wire cleanly with GND');

# GUI-TC-175..182: Top toolbar Create -> Label, l shortcut, floating A symbol, attach to wire, empty click, Escape, move & delete sync
ok($चालकः->execute_script(q{
  const btn = document.querySelector("#create-menu-btn");
  const menu = document.querySelector("#create-menu");
  const lblBtn = document.querySelector("#create-label-btn");
  btn.click();
  const opened = !menu.hidden && /Label/i.test(lblBtn.textContent);
  lblBtn.click();
  const dlg = document.querySelector("#label-dialog");
  const dlgOpen = menu.hidden && !dlg.hidden;
  const okBg = getComputedStyle(document.querySelector("#label-apply-btn")).backgroundColor;
  const propBg = getComputedStyle(document.querySelector("#prop-apply-btn")).backgroundColor;
  document.querySelector("#label-cancel-btn").click();
  return opened && dlgOpen && dlg.hidden && okBg === "rgb(76, 175, 80)" && propBg === "rgb(76, 175, 80)";
}), 'GUI-TC-175 & GUI-TC-176: Top toolbar Create menu has Label (L) and opens Create Wire Label dialog');

ok($चालकः->execute_script(q{
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"l", bubbles:true}));
  const dlg = document.querySelector("#label-dialog");
  const inp = document.querySelector("#label-name-input");
  const opened = !dlg.hidden;
  inp.value = "CLK";
  document.querySelector("#label-apply-btn").click();
  const c = document.querySelector("#circuit-canvas");
  const preview = c.querySelector(".नामपट्टिका-पूर्वावलोकन");
  const hasA = preview && preview.querySelector(".नाम-अक्षरः").textContent === "A" && preview.querySelector(".नाम-पाठः").textContent === "CLK";
  const modeOk = document.querySelector("#status-mode").textContent === "Mode: Label";
  // GUI-TC-180: Clicking empty canvas far from any wire does NOT attach label
  const r = c.getBoundingClientRect();
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + 1200, clientY: r.top + 1200}));
  const stillInLabelMode = c.classList.contains("नामपट्टिका-सक्रिय") && document.querySelectorAll(".तार-नामपट्टिका").length === 0;
  // GUI-TC-179: Click directly on last committed wire to attach CLK label
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  const targetWire = wires[wires.length - 1];
  const pts = targetWire.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  const midX = (pts[0][0] + pts[1][0]) / 2, midY = (pts[0][1] + pts[1][1]) / 2;
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + midX, clientY: r.top + midY}));
  const attached = document.querySelectorAll(".तार-नामपट्टिका").length === 1 &&
                   document.querySelector(".तार-नामपट्टिका text").textContent === "CLK";
  const exited = !c.classList.contains("नामपट्टिका-सक्रिय") && !c.querySelector(".नामपट्टिका-पूर्वावलोकन") &&
                 document.querySelector("#status-mode").textContent === "Mode: Select";
  return opened && hasA && modeOk && stillInLabelMode && attached && exited;
}), 'GUI-TC-177, 178, 179, 180: l shortcut opens dialog, shows A symbol, ignores empty canvas, attaches CLK label to wire and exits Label mode');

ok($चालकः->execute_script(q{
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"L", bubbles:true}));
  document.querySelector("#label-name-input").value = "TMP";
  document.querySelector("#label-apply-btn").click();
  const c = document.querySelector("#circuit-canvas");
  const active = c.classList.contains("नामपट्टिका-सक्रिय") && !!c.querySelector(".नामपट्टिका-पूर्वावलोकन");
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  return active && !c.classList.contains("नामपट्टिका-सक्रिय") && !c.querySelector(".नामपट्टिका-पूर्वावलोकन") &&
         document.querySelectorAll(".तार-नामपट्टिका").length === 1;
}), 'GUI-TC-181: Escape cancels Label placement mode without attaching label');

ok($चालकः->execute_script(q{
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  const labeledWire = wires[wires.length - 1];
  const lbl = document.querySelector(".तार-नामपट्टिका");
  const x0 = parseFloat(lbl.dataset.lx);
  labeledWire.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 200, clientY: 200}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 230, clientY: 210}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  const moved = parseFloat(lbl.dataset.lx) !== x0;
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Delete", bubbles:true}));
  const deletedWithWire = document.querySelectorAll(".तार-नामपट्टिका").length === 0;
  return moved && deletedWithWire;
}), 'GUI-TC-182: Attached wire label moves with wire drag and deletes when wire is deleted');

# GUI-TC-186 & GUI-TC-187: Case-sensitive imaginary connectivity lines (.सम्पर्क-रेखा) & hover highlighting (.सम्पर्क-सक्रिय)
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const r = c.getBoundingClientRect();
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  if (wires.length < 3) return false;
  const attach = (wire, name) => {
    const pts = wire.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
    const mx = (pts[0][0] + pts[1][0]) / 2, my = (pts[0][1] + pts[1][1]) / 2;
    document.dispatchEvent(new KeyboardEvent("keydown", {key:"l", bubbles:true}));
    document.querySelector("#label-name-input").value = name;
    document.querySelector("#label-apply-btn").click();
    c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + mx, clientY: r.top + my}));
    return { mx, my };
  };
  const p0 = attach(wires[0], "NET_A");
  const p1 = attach(wires[1], "NET_A");
  attach(wires[2], "net_a"); // lowercase — case-sensitive must NOT connect to NET_A
  const chk = document.querySelector("#view-connectivity-chk");
  chk.click(); // enable Highlight connectivity
  // Before hover -> ZERO flightlines shown
  const noneBeforeHover = document.querySelectorAll("#wire-layer line.सम्पर्क-रेखा").length === 0;
  // Hover within 10px of wire 0 -> shows 1 flightline and highlights wire 0, wire 1, and flightline (NOT wire 2 "net_a")
  c.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: r.left + p0.mx + 4, clientY: r.top + p0.my}));
  const lines = [...document.querySelectorAll("#wire-layer line.सम्पर्क-रेखा")];
  const oneFlightline = lines.length === 1 && lines[0].dataset.label === "NET_A";
  const hoverOk = wires[0].classList.contains("सम्पर्क-सक्रिय") &&
                  wires[1].classList.contains("सम्पर्क-सक्रिय") &&
                  !wires[2].classList.contains("सम्पर्क-सक्रिय") &&
                  lines[0].classList.contains("सम्पर्क-सक्रिय");
  const x2Before = parseFloat(lines[0].getAttribute("x2"));
  // Move mouse away to empty canvas -> flightlines and highlights clear immediately
  c.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: r.left + 1200, clientY: r.top + 1200}));
  const clearedOnLeave = document.querySelectorAll("#wire-layer line.सम्पर्क-रेखा").length === 0 &&
                         document.querySelectorAll("#wire-layer .सम्पर्क-सक्रिय").length === 0;
  // Move wire 1, then re-hover wire 0 -> flightline endpoint updates dynamically (GUI-TC-187)
  wires[1].dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 200, clientY: 200}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 240, clientY: 200}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  c.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: r.left + p0.mx + 4, clientY: r.top + p0.my}));
  const updatedLine = document.querySelector("#wire-layer line.सम्पर्क-रेखा");
  const movedOk = updatedLine && parseFloat(updatedLine.getAttribute("x2")) !== x2Before;
  // Uncheck Highlight connectivity -> flightlines and highlights clear
  chk.click();
  const clearedOk = document.querySelectorAll("#wire-layer line.सम्पर्क-रेखा").length === 0 &&
                    document.querySelectorAll("#wire-layer .सम्पर्क-सक्रिय").length === 0;
  return noneBeforeHover && oneFlightline && hoverOk && clearedOnLeave && movedOk && clearedOk;
}), 'GUI-TC-186 & GUI-TC-187: Connectivity flightlines & highlights appear ONLY on hover near wire (case-sensitive), update on move, and clear on leave/uncheck');

# GUI-TC-188: Double-clicking an attached wire label opens #label-dialog pre-filled and updates label in place
ok($चालकः->execute_script(q{
  const lbl = document.querySelector("#wire-layer .तार-नामपट्टिका[data-label='NET_A']");
  if (!lbl) return false;
  lbl.dispatchEvent(new MouseEvent("dblclick", {bubbles:true}));
  const dlg = document.querySelector("#label-dialog");
  const inp = document.querySelector("#label-name-input");
  const openedPrefilled = !dlg.hidden && inp.value === "NET_A";
  inp.value = "NET_Z";
  document.querySelector("#label-apply-btn").click();
  const c = document.querySelector("#circuit-canvas");
  return openedPrefilled && dlg.hidden && !c.classList.contains("नामपट्टिका-सक्रिय") &&
         lbl.dataset.label === "NET_Z" && lbl.querySelector("text").textContent === "NET_Z";
}), 'GUI-TC-188: Double-clicking attached wire label opens label dialog pre-filled and renames label in place');

# GUI-TC-189: Create a standalone wire anywhere on empty canvas (outside <20px of any object)
ok($चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const r = c.getBoundingClientRect();
  const before = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"w", bubbles:true}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + 900, clientY: r.top + 120}));
  const started = !!document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन");
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + 1020, clientY: r.top + 120}));
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));
  const after = document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;
  return started && after === before + 1 && !c.classList.contains("तार-सक्रिय");
}), 'GUI-TC-189: Wire can be created anywhere on empty canvas outside <20px of objects');

# GUI-TC-190 & GUI-TC-191: Toolbar Save button opens .ped dialog (Name/Author/Description) and saves valid .ped with unique IDs & coordinates
ok($चालकः->execute_script(q{
  const app = document.querySelector("app-shell");
  const saveBtn = document.querySelector("#save-ped-btn");
  const dlg = document.querySelector("#save-ped-dialog");
  saveBtn.click();
  const opened = !dlg.hidden && !!document.querySelector("#ped-name-input") && !!document.querySelector("#ped-author-input") && !!document.querySelector("#ped-desc-input");
  document.querySelector("#ped-cancel-btn").click();
  const cancelled = dlg.hidden;
  // Re-open, fill metadata, click Save
  saveBtn.click();
  document.querySelector("#ped-name-input").value = "demo_mcu";
  document.querySelector("#ped-author-input").value = "Tester";
  document.querySelector("#ped-desc-input").value = "LED test";
  document.querySelector("#ped-save-confirm-btn").click();
  const ped = app._अन्तिम_ped;
  if (!ped || !dlg.hidden) return false;
  const ids = new Set(ped.objects.map(o => o.id));
  const uniqueObjIds = ped.objects.length >= 4 && ids.size === ped.objects.length && ped.objects.every(o => o.id && typeof o.x === "number" && typeof o.y === "number");
  const wiresOk = ped.wires.length >= 1 && ped.wires.every(w => w.id && Array.isArray(w.points) && w.points.length >= 2);
  const titleUpdated = document.querySelector(".योजना-नाम").textContent === "demo_mcu.ped";
  return opened && cancelled && ped.format === "ped" && ped.metadata.name === "demo_mcu" && ped.metadata.author === "Tester" && uniqueObjIds && wiresOk && titleUpdated;
}), 'GUI-TC-190 & GUI-TC-191: Save button opens .ped dialog and exports valid .ped format with unique IDs and exact canvas coordinates');

# GUI-TC-192 & GUI-TC-193: Import (.ped) button filters .ped files and round-trip import produces identical canvas state
ok($चालकः->execute_script(q{
  const app = document.querySelector("app-shell");
  const impBtn = document.querySelector("#import-ped-btn");
  const impInp = document.querySelector("#ped-file-input");
  const filterOk = !!impBtn && !!impInp && impInp.getAttribute("accept") === ".ped";
  const ped1 = app._अन्तिम_ped;
  const imported = app._ped_आयातम्(JSON.parse(JSON.stringify(ped1)));
  const ped2 = app._ped_निर्माणम्(ped1.metadata);
  const objsMatch = JSON.stringify(ped2.objects) === JSON.stringify(ped1.objects);
  const wiresMatch = JSON.stringify(ped2.wires) === JSON.stringify(ped1.wires);
  const dotsMatch = JSON.stringify(ped2.solderDots) === JSON.stringify(ped1.solderDots);
  const canvasMatch = JSON.stringify(ped2.canvas) === JSON.stringify(ped1.canvas);
  return filterOk && imported && objsMatch && wiresMatch && dotsMatch && canvasMatch;
}), 'GUI-TC-192 & GUI-TC-193: Import (.ped) button accepts .ped and round-trip import restores identical objects, wires, labels, and solder dots');

# GUI-TC-194: Ctrl+A selects all components and all committed wires in workspace
ok($चालकः->execute_script(q{
  document.querySelectorAll(".चयनित, .चयनित-तार").forEach(e => e.classList.remove("चयनित", "चयनित-तार"));
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"a", ctrlKey:true, bubbles:true}));
  const comps = [...document.querySelectorAll(".कैनवास-घटकम्")];
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  const allCompsSelected = comps.length > 0 && comps.every(c => c.classList.contains("चयनित"));
  const allWiresSelected = wires.length > 0 && wires.every(w => w.classList.contains("चयनित-तार"));
  document.querySelectorAll(".चयनित, .चयनित-तार").forEach(e => e.classList.remove("चयनित", "चयनित-तार"));
  return allCompsSelected && allWiresSelected;
}), 'GUI-TC-194: Ctrl+A selects all components and all committed wires in the workspace');

# GUI-TC-101: Selecting a wire and pressing Delete key removes only that wire
ok($चालकः->execute_script(q{
  const wires = [...document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)")];
  const before = wires.length;
  const last = wires[wires.length - 1];
  document.querySelectorAll(".चयनित-तार").forEach(e => e.classList.remove("चयनित-तार"));
  last.classList.add("चयनित-तार");
  document.dispatchEvent(new KeyboardEvent("keydown", {key:"Delete", bubbles:true}));
  return document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length === before - 1;
}), 'GUI-TC-101: Selecting a wire and pressing Delete removes it from canvas');

$चालकः->execute_script('document.querySelectorAll(".कैनवास-घटकम्").forEach(e=>e.classList.remove("चयनित")); document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").classList.add("चयनित");');
my $पूर्वतार = $चालकः->execute_script('return document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;');
$चालकः->find_element('#delete-btn', 'css')->click();
is(scalar(@{$चालकः->find_elements('.कैनवास-घटकम्[data-type="wokwi-led"]', 'css')}), 0, 'GUI-TC-94: Delete removes selected LED');
is($चालकः->execute_script('return document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;'), $पूर्वतार - 1, 'GUI-TC-102: Deleting LED cascades and removes only the LED wire');

# --- Group 4: Workspace Tabs, C->HEX Editor, Debug, Zoom ---
is(scalar(@{$चालकः->find_elements('[role="tab"]', 'css')}), 3, 'GUI-TC-103: Workspace has 3 tabs (Circuit, Firmware, Debug)');

$चालकः->find_element('[data-tab="firmware"]', 'css')->click();
ok($चालकः->find_element('#firmware-tab-panel', 'css')->is_displayed(), 'GUI-TC-104: Firmware tab panel visible');
ok($चालकः->find_element('#firmware-board-select', 'css')->is_displayed(), 'GUI-ADR-015: Firmware tab has Board selector');

my $संहिता = $चालकः->find_element('#c-code-editor', 'css');
my $षोडशाङ्कः = $चालकः->find_element('#hex-viewer-output', 'css');
ok($संहिता->is_displayed() && $षोडशाङ्कः->is_displayed(), 'GUI-TC-107: Split C editor & HEX viewer visible');
ok($चालकः->execute_script('return document.querySelector("#hex-viewer-output").readOnly === true;'), 'GUI-TC-109: HEX viewer is read-only');

$संहिता->send_keys('int main(void) { return 0; }');
$चालकः->find_element('#convert-hex-btn', 'css')->click();
like($षोडशाङ्कः->get_attribute('value'), qr/:00000001FF$/, 'GUI-TC-110: Convert to HEX produces valid Intel HEX EOF record');

$चालकः->find_element('#firmware-apply-btn', 'css')->click();
like($चालकः->find_element('#firmware-info', 'css')->get_text(), qr/main\.hex/, 'GUI-TC-110: Load into Simulator updates firmware info');
ok($चालकः->execute_script('return document.querySelector(".आरम्भ-बटन्").disabled === false;'), 'GUI-TC-110: Start button enabled after firmware load');

$चालकः->find_element('[data-tab="debug"]', 'css')->click();
ok($चालकः->find_element('#debug-tab-panel', 'css')->is_displayed(), 'GUI-TC-105: Debug tab panel visible');
ok($चालकः->find_element('#debug-board-select', 'css')->is_displayed(), 'GUI-ADR-015: Debug tab has Board selector');
like($चालकः->find_element('#debug-registers', 'css')->get_text(), qr/PC: 0x0000/, 'GUI-TC-105: CPU registers displayed');

$चालकः->find_element('[data-tab="circuit"]', 'css')->click();
ok($चालकः->find_element('#circuit-tab-panel', 'css')->is_displayed(), 'GUI-TC-106: Returned to Circuit tab');

my $ज़ूम_वृद्धि = $चालकः->find_element('#zoom-in-btn', 'css');
$ज़ूम_वृद्धि->click() for 1..10;
is($चालकः->execute_script('return document.querySelector("#circuit-canvas").style.transform;'), 'scale(3)', 'GUI-TC-113: Zoom In clamps cleanly at 3.0x');
is($चालकः->find_element('#status-zoom', 'css')->get_text(), 'Zoom: 300%', 'GUI-TC-139: Status bar shows Zoom: 300%');

# GUI-TC-126: Sticky canvas toolbar stays fixed on scroll
ok($चालकः->execute_script(q{
  const tb = document.querySelector("#canvas-toolbar");
  const wrap = document.querySelector(".कैनवास-आवरणम्");
  wrap.scrollTop = 200;
  return getComputedStyle(tb).position === "sticky" && tb.getBoundingClientRect().top >= wrap.getBoundingClientRect().top - 1;
}), 'GUI-TC-126: Canvas toolbar with zoom stays sticky and visible when scrolling');

# GUI-TC-127: Full canvas wrapper matches canvas background color (no white patch on zoom)
ok($चालकः->execute_script(q{
  const wBg = getComputedStyle(document.querySelector(".कैनवास-आवरणम्")).backgroundColor;
  const cBg = getComputedStyle(document.querySelector("#circuit-canvas")).backgroundColor;
  return wBg === cBg && wBg !== "rgb(255, 255, 255)" && wBg !== "rgba(0, 0, 0, 0)";
}), 'GUI-TC-127: Full canvas area has uniform non-white background color when zoomed');

my $ज़ूम_ह्रास = $चालकः->find_element('#zoom-out-btn', 'css');
$ज़ूम_ह्रास->click() for 1..15;
is($चालकः->execute_script('return document.querySelector("#circuit-canvas").style.transform;'), 'scale(0.4)', 'GUI-TC-114: Zoom Out clamps cleanly at 0.4x');

$चालकः->quit();
done_testing();
