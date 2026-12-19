#!/usr/bin/env perl
use strict;
use warnings;
use utf8;
use Test::More;
use Selenium::Remote::Driver;

my $जालपता = $ENV{GUI_URL} || 'http://localhost:8080/scripts/gui/mcu_gui.html';
my @विकल्पाः = ('--window-size=1440,900');
push @विकल्पाः, '--headless=new' if $ENV{HEADLESS};

my $चालकः = Selenium::Remote::Driver->new_from_caps(
    remote_server_addr   => $ENV{SELENIUM_HOST} || '127.0.0.1',
    port                 => $ENV{SELENIUM_PORT} || 4444,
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
}

# --- Group 0: Governance, Controls, Sidebar, Toolbar ---
like($चालकः->get_title(), qr/Arduino Simulator/, 'GUI-TC-01: Page title is in English');
ok($चालकः->execute_script('return document.querySelector(".आरम्भ-बटन्").disabled === true;'), 'GUI-TC-19: Start disabled before firmware');
ok($चालकः->execute_script('return document.querySelector(".एकपद-बटन्").disabled === true;'), 'GUI-TC-19: Step disabled before firmware');
is(scalar(@{$चालकः->find_elements('#speed-select option', 'css')}), 4, 'GUI-TC-20: Speed selector has 4 options');

my $संग्रहाः = $चालकः->find_elements('.संग्रह-शीर्षम्', 'css');
is(scalar(@$संग्रहाः), 4, 'GUI-TC-87: Sidebar has 4 collapsible collections');
is(scalar(@{$चालकः->find_elements('.संग्रह-सूचि[data-collection="connector"] .तार-बटन्', 'css')}), 1, 'GUI-TC-115: Wire tool is in Connector sidebar');
like($चालकः->execute_script('return document.querySelector(".तार-बटन्").dataset.tooltip;'), qr/\bw\b/i, 'GUI-TC-115: Wire tooltip mentions w shortcut');
ok($चालकः->execute_script('const c = document.querySelector(".घटक-कार्ड"); return c.children.length === 1 && c.children[0].tagName.toLowerCase() === "svg";'), 'GUI-TC-88: Sidebar cards are SVG-only (no text)');
is(scalar(@{$चालकः->find_elements('#canvas-toolbar button', 'css')}), 5, 'GUI-TC-90: Canvas toolbar shows 5 editing buttons');

# --- Group 1: Drag-and-Drop, Multi-Board & Pin Verification ---
घटक_स्थापनम्('wokwi-arduino-uno', 240, 140);
घटक_स्थापनम्('wokwi-arduino-uno', 900, 500);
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
      if (Math.abs(d - 22) > 0.5) return false;
    }
  }
  return true;
}), 'GUI-TC-117: All 18 top and 13 bottom Arduino Uno pins are uniformly equidistant (22px)');
ok($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\']").querySelectorAll("text").length >= 31;'), 'GUI-TC-118: Every board pin has a visible name marking');
ok($चालकः->execute_script('const t = [...document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\']").querySelectorAll("text")].find(e => e.textContent === "D13"); return t && parseFloat(t.getAttribute("font-size")) >= 11;'), 'GUI-TC-122: Board pin marking text is >= 11px');

घटक_स्थापनम्('wokwi-led', 260, 260);
is($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").querySelectorAll(".पिन").length;'), 2, 'GUI-TC-85: LED has 2 pins (A, K)');
like($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").textContent;'), qr/A\+.*K-/s, 'GUI-TC-85: LED has A+ and K- labels');

घटक_स्थापनम्('wokwi-pushbutton', 340, 260);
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

# Paste 2 waypoints on empty canvas, then click target pin
$चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const r = c.getBoundingClientRect();
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + 200, clientY: r.top + 180}));
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + 240, clientY: r.top + 220}));
});
$चालकः->execute_script('document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\'] .पिन[data-pin=\'A\']").dispatchEvent(new MouseEvent("click", {bubbles:true}));');
is($चालकः->execute_script('return document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;'), 1, 'GUI-TC-97: Wire created as SVG <polyline> between D13 and LED A');
is($चालकः->execute_script('return document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("stroke");'), '#000000', 'GUI-TC-124: Permanent wire is solid black (#000000)');
ok($चालकः->execute_script('return document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points").trim().split(/\s+/).length >= 4;'), 'GUI-TC-120: Committed wire includes source + waypoints + target');
ok($चालकः->execute_script(q{
  const pts = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  for (let i = 1; i < pts.length; i++) {
    const dx = Math.abs(pts[i][0] - pts[i-1][0]);
    const dy = Math.abs(pts[i][1] - pts[i-1][1]);
    if (dx > 0.5 && dy > 0.5) return false;
  }
  return true;
}), 'GUI-TC-123: Every wire segment is strictly 0 deg (horizontal) or 90 deg (vertical)');

# GUI-TC-125 & GUI-TC-129: Start another wire from D12, click on first wire's waypoint/segment to create T-junction solder dot, press Escape
$चालकः->execute_script('document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-arduino-uno\'] .पिन[data-pin=\'D12\']").dispatchEvent(new MouseEvent("click", {bubbles:true}));');
$चालकः->execute_script(q{
  const c = document.querySelector("#circuit-canvas");
  const r = c.getBoundingClientRect();
  const pts = document.querySelector("#wire-layer polyline:not(.तार-पूर्वावलोकन)").getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number));
  const [jx, jy] = pts[1];
  c.dispatchEvent(new MouseEvent("click", {bubbles:true, clientX: r.left + jx, clientY: r.top + jy}));
});
$चालकः->execute_script('document.dispatchEvent(new KeyboardEvent("keydown", {key:"Escape", bubbles:true}));');
ok($चालकः->execute_script('return !document.querySelector("#circuit-canvas").classList.contains("तार-सक्रिय");'), 'GUI-TC-121: Pressing Escape exits wire mode back to normal mode');
ok($चालकः->execute_script('return !document.querySelector("#wire-layer polyline.तार-पूर्वावलोकन") && document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length === 2;'), 'GUI-TC-125: Escape deletes uncommitted preview and keeps clicked permanent black segment');
ok($चालकः->execute_script('return document.querySelectorAll("#wire-layer circle.सोल्डर-बिन्दुः").length >= 1;'), 'GUI-TC-129: Solder dot renders at 3-wire T-junction');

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

# GUI-TC-135: Multi-select group move (select LED + Push Button, drag LED, both move)
ok($चालकः->execute_script(q{
  const led = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-led']");
  const btn = document.querySelector(".कैनवास-घटकम्[data-type='wokwi-pushbutton']");
  const l0 = parseInt(led.style.left, 10), b0 = parseInt(btn.style.left, 10);
  led.classList.add("चयनित"); btn.classList.add("चयनित");
  led.dispatchEvent(new MouseEvent("mousedown", {bubbles:true, clientX: 100, clientY: 100}));
  document.dispatchEvent(new MouseEvent("mousemove", {bubbles:true, clientX: 150, clientY: 130}));
  document.dispatchEvent(new MouseEvent("mouseup", {bubbles:true}));
  return parseInt(led.style.left, 10) === l0 + 50 && parseInt(btn.style.left, 10) === b0 + 50;
}), 'GUI-TC-135: Multi-select group move moves all selected items together');

# --- Group 3: Rotate CW/CCW & Delete Cascade ---
$चालकः->execute_script('document.querySelectorAll(".कैनवास-घटकम्").forEach(e=>e.classList.remove("चयनित")); document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").classList.add("चयनित");');
$चालकः->find_element('#rotate-btn', 'css')->click();
is($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").dataset.rotation;'), '90', 'GUI-TC-91: Rotate CW rotates LED to 90 deg');
$चालकः->find_element('#rotate-ccw-btn', 'css')->click();
is($चालकः->execute_script('return document.querySelector(".कैनवास-घटकम्[data-type=\'wokwi-led\']").dataset.rotation;'), '0', 'GUI-TC-96: Rotate CCW returns LED to 0 deg');

$चालकः->find_element('#delete-btn', 'css')->click();
is(scalar(@{$चालकः->find_elements('.कैनवास-घटकम्[data-type="wokwi-led"]', 'css')}), 0, 'GUI-TC-94: Delete removes selected LED');
is($चालकः->execute_script('return document.querySelectorAll("#wire-layer polyline:not(.तार-पूर्वावलोकन)").length;'), 1, 'GUI-TC-102: Deleting LED cascades and removes only the LED wire');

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
