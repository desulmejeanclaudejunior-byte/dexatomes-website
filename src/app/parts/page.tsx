import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowRight, BookOpen, Check, GraduationCap, MousePointerClick, Package, ShoppingCart, Smartphone, Wrench } from 'lucide-react'
import labParts from '@/content/lab-parts.json'
import Reveal from '@/components/Reveal'
import Eyebrow from '@/components/Eyebrow'
import Backdrop from '@/components/Backdrop'
import { contact } from '@/content/site'

export const metadata: Metadata = {
  title: 'Parts to build your project | DexAtomes',
  description: 'Every part for the DEXUS Lab projects and courses: drones, rockets, robots, a robot arm, smart home sensors and solar kits. Pick your project and buy on Amazon.',
}

// Amazon Associates tag: every sale through these links pays a commission.
const AMAZON_TAG = 'dexatomes20-20'
const buy = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}${AMAZON_TAG ? `&tag=${AMAZON_TAG}` : ''}`

// DEXUS Lab app colors
const C = { navy: '#081225', navyMid: '#0F1F3D', navyLight: '#1E3A5F', soft: '#64748B', border: '#E2E8F0', blue: '#2563EB', page: '#F4F6F9' }

type Kit = {
  id: string; course: string; cover: string; title: string; why: string; kitQ: string
  book?: { title: string; status: string }
  items: [name: string, query: string, img: string, chapter: string][]
}

const kits: Kit[] = [
  {
    id: 'electronics', course: 'Electronics & Circuit Design', cover: 'electronics', title: 'Electronics starter kit',
    why: 'Everything to build the circuits from the lessons on a breadboard and measure them.', kitQ: 'arduino electronics starter kit components',
    book: { title: 'Arduino Mastery', status: 'Coming 2027' },
    items: [
      ['Arduino Uno compatible starter kit', 'arduino uno starter kit breadboard', 'uno', 'Basic Circuit Theory'],
      ['Digital multimeter', 'digital multimeter auto ranging', 'dmm', 'Tools & Measurements'],
      ['Resistor, capacitor and LED assortment', 'resistor capacitor led assortment kit', 'resistors', 'Resistors & Capacitors'],
      ['Soldering iron station', 'soldering iron station temperature control', 'solder', 'Soldering & Assembly'],
    ],
  },
  {
    id: 'robotics', course: 'Robotics Engineering', cover: 'robotics', title: 'Robotics kit',
    why: 'Motors, drivers and a chassis to build the robots from the course.', kitQ: 'arduino robot car kit 4wd',
    book: { title: 'Robotique Moderne', status: 'Available · $9.99' },
    items: [
      ['Robot car chassis kit', 'arduino robot car chassis kit 4wd', 'chassis', 'Building a Robot'],
      ['Servo motors (SG90 / MG996R)', 'mg996r servo motor', 'servo', 'Motors & Motion'],
      ['Motor driver boards', 'l298n motor driver', 'l298n', 'Programming Motion'],
      ['Ultrasonic distance sensors', 'hc-sr04 ultrasonic sensor', 'hcsr04', 'Sensors I'],
    ],
  },
  {
    id: 'iot', course: 'Smart Devices & IoT', cover: 'iot-esp32', title: 'ESP32 IoT kit',
    why: 'Wi-Fi and Bluetooth boards with the sensors used in the IoT projects.', kitQ: 'esp32 starter kit sensors',
    book: { title: 'ESP32 In Action', status: 'Coming 2027' },
    items: [
      ['ESP32 development boards (pack)', 'esp32 devkit v1 development board', 'esp32', 'Meet the ESP32'],
      ['Sensor kit (temperature, humidity, motion, light)', 'esp32 sensor kit 37 in 1', 'sensors', 'Sensors for IoT'],
      ['0.96 inch OLED displays', '0.96 oled display i2c ssd1306', 'oled', 'Home Automation'],
      ['Relay modules', '5v relay module 2 channel', 'relay', 'Actuators & Outputs'],
    ],
  },
  {
    id: 'drones', course: 'Drone Engineering & Piloting', cover: 'drones', title: 'Drone builder parts',
    why: 'The frame, motors and electronics to build and fly your own quadcopter.', kitQ: 'fpv drone kit diy 5 inch',
    book: { title: 'Drone Technology', status: 'Coming 2027' },
    items: [
      ['5 inch FPV drone frame', '5 inch fpv drone frame carbon', 'frame', 'Building a Quadcopter'],
      ['Brushless motors and ESC set', 'fpv brushless motor 2207 esc', 'motor', 'Drone Anatomy'],
      ['Flight controller stack', 'f7 flight controller stack', 'fc', 'Flight Controllers'],
      ['LiPo batteries and safe charger', '4s lipo battery charger balance', 'lipo', 'Power Systems'],
    ],
  },
  {
    id: 'embedded', course: 'Embedded Systems Engineering', cover: 'hardware-engineering', title: 'Embedded systems kit',
    why: 'A real microcontroller, a debugger and a logic analyzer: the tools used in industry.', kitQ: 'stm32 nucleo starter kit',
    items: [
      ['STM32 development board', 'stm32 nucleo development board', 'stm32', 'Embedded Systems Landscape'],
      ['8-channel USB logic analyzer', 'usb logic analyzer 24mhz 8 channel', 'logic', 'Debugging Embedded Systems'],
      ['USB to UART adapter', 'usb to ttl serial adapter cp2102', 'uart', 'Communication Interfaces'],
      ['Jumper wire set', 'dupont jumper wires kit', 'jumper', 'Prototyping to Production'],
    ],
  },
]

// Example photos: Wikimedia Commons, free licences (credits listed at the bottom of the page).
const credits = [
  { k: 'breadboard', title: "400 points breadboard.jpg", artist: "oomlout", lic: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg" },
  { k: 'crimper', title: "Wire ferrule crimper, KBT brand (closed).jpg", artist: "Retired electrician", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Wire_ferrule_crimper,_KBT_brand_(closed).jpg" },
  { k: 'dht22', title: "AM2302 (DHT22) digital temperature and humidity sensor module.jpg", artist: "Suyash Dwivedi", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:AM2302_(DHT22)_digital_temperature_and_humidity_sensor_module.jpg" },
  { k: 'fpvcam', title: "Runcam Eagle black FPV camera with bracket.jpg", artist: "Lucasbosch", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Runcam_Eagle_black_FPV_camera_with_bracket.jpg" },
  { k: 'fuse', title: "Broke Fuse.jpg", artist: "A7N8X", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Broke_Fuse.jpg" },
  { k: 'goggles', title: "DJI FPV Goggles V2.jpg", artist: "KKPCW", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:DJI_FPV_Goggles_V2.jpg" },
  { k: 'holder18650', title: "Comparison of 18650 and 21700 battery compartments 02.jpg", artist: "Retired electrician", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Comparison_of_18650_and_21700_battery_compartments_02.jpg" },
  { k: 'knife', title: "Various scalpels.png", artist: "Unknown author", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Various_scalpels.png" },
  { k: 'launchpad', title: "Rocket Launch.gif", artist: "Glosome", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Rocket_Launch.gif" },
  { k: 'rocketkit', title: "Rocket Repairs (3502547047).jpg", artist: "jurvetson", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Rocket_Repairs_(3502547047).jpg" },
  { k: 'parachute', title: "Rocket Repairs (3502547047).jpg", artist: "jurvetson", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Rocket_Repairs_(3502547047).jpg" },
  { k: 'rocketmotor', title: "Estes Model Rocket Motors.jpg", artist: "Cassavau", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Estes_Model_Rocket_Motors.jpg" },
  { k: 'lifepo4', title: "Lithium Iron Phosphate LiFePO4 Cells 700 Ah Amp Hours 3.25 Volts - 2.jpg", artist: "Yo-Co-Man", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Lithium_Iron_Phosphate_LiFePO4_Cells_700_Ah_Amp_Hours_3.25_Volts_-_2.jpg" },
  { k: 'mc4', title: "MC4 Connector Front and Top View.jpg", artist: "Orion Lawlor", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:MC4_Connector_Front_and_Top_View.jpg" },
  { k: 'pot', title: "Rotary Potentiometer.jpg", artist: "User:Zephyris", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Rotary_Potentiometer.jpg" },
  { k: 'powerstation', title: "Goal Zero Yeti 1400 Lithium Portable Power Station with WiFi Battery Pack with MacBook Pro - USB-C Power Delivery Specification (PD spec) (43467687445).jpg", artist: "Tony Webster from Minneapolis, Minnesota, United States", lic: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Goal_Zero_Yeti_1400_Lithium_Portable_Power_Station_with_WiFi_Battery_Pack_with_MacBook_Pro_-_USB-C_Power_Delivery_Specification_(PD_spec)_(43467687445).jpg" },
  { k: 'printer3d', title: "Prusa i3 3D Printer - Reprap - Completed.jpg", artist: "John Abella", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Prusa_i3_3D_Printer_-_Reprap_-_Completed.jpg" },
  { k: 'propeller', title: "Propeller of a Quadcopter - Side view.jpg", artist: "Ali.yusuf7", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Propeller_of_a_Quadcopter_-_Side_view.jpg" },
  { k: 'radio', title: "2024 Dron DJI Mini 4 Pro (10).jpg", artist: "Jacek Halicki", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:2024_Dron_DJI_Mini_4_Pro_(10).jpg" },
  { k: 'solarpanel', title: "BP Solar 12V solar panel.jpg", artist: "JayCubby", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:BP_Solar_12V_solar_panel.jpg" },
  { k: 'waterrocket', title: "Figure 2 - Water Rocket.jpg", artist: "Joo Nath", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Figure_2_-_Water_Rocket.jpg" },
  { k: 'supply5v', title: "CAT-B25-Power-Supply.jpg", artist: "MarcoTangerino", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:CAT-B25-Power-Supply.jpg" },
  { k: 'uno', title: "Arduino Uno - R3.jpg", artist: "SparkFun Electronics from Boulder, USA", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg" },
  { k: 'dmm', title: "Cen-Tech Digital Multimeter (ii).jpg", artist: "Kshew12", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Cen-Tech_Digital_Multimeter_(ii).jpg" },
  { k: 'resistors', title: "Electronic-Axial-Lead-Resistors-Array.jpg", artist: "Evan-Amos", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg" },
  { k: 'solder', title: "Soldering Station 375A+.jpg", artist: "Leisto", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Soldering_Station_375A+.jpg" },
  { k: 'stm32', title: "Nucleo-board.jpg", artist: "Avandalen", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Nucleo-board.jpg" },
  { k: 'logic', title: "8 Channel USB logic analyzer (5172098012).jpg", artist: "Dilshan Jayakody from Maharagama, Sri Lanka", lic: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:8_Channel_USB_logic_analyzer_(5172098012).jpg" },
  { k: 'uart', title: "Silicon Labs CP2102.png", artist: "SparkFun Electronics", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Silicon_Labs_CP2102.png" },
  { k: 'jumper', title: "A few Jumper Wires.jpg", artist: "oomlout", lic: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:A_few_Jumper_Wires.jpg" },
  { k: 'esp32', title: "Espressif ESP-WROOM-32 Wi-Fi & Bluetooth Module.jpg", artist: "Brian Krent", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Espressif_ESP-WROOM-32_Wi-Fi_&_Bluetooth_Module.jpg" },
  { k: 'sensors', title: "Dht11.jpg", artist: "Edwiyanto", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Dht11.jpg" },
  { k: 'oled', title: "Adafruit 128x64 OLED FeatherWing with Adafruit AHT20 Temperature & Humidity Sensor.gif", artist: "Kattni Rembor", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Adafruit_128x64_OLED_FeatherWing_with_Adafruit_AHT20_Temperature_&_Humidity_Sensor.gif" },
  { k: 'relay', title: "SRD-05VDC-SL-C 5V one-channel relay module.jpg", artist: "Suyash Dwivedi", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:SRD-05VDC-SL-C_5V_one-channel_relay_module.jpg" },
  { k: 'chassis', title: "Arduino Robot (6099948101).jpg", artist: "Iouri Goussev", lic: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Arduino_Robot_(6099948101).jpg" },
  { k: 'servo', title: "Tower Pro SG90 micro servo motor.jpg", artist: "Suyash Dwivedi", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Tower_Pro_SG90_micro_servo_motor.jpg" },
  { k: 'l298n', title: "M\u00f3dulo Driver de Motor Ponte H L298N (Vista Superior).png", artist: "Luiz Augusto Souza de Mesquita", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:M\u00f3dulo_Driver_de_Motor_Ponte_H_L298N_(Vista_Superior).png" },
  { k: 'hcsr04', title: "SparkFun HC-SR04 Ultrasonic-Sensor 13959-01a.jpg", artist: "SparkFun", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:SparkFun_HC-SR04_Ultrasonic-Sensor_13959-01a.jpg" },
  { k: 'frame', title: "XLabs Shrike V2 200 mm quadcopter frame with components.jpg", artist: "Lucasbosch", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:XLabs_Shrike_V2_200_mm_quadcopter_frame_with_components.jpg" },
  { k: 'motor', title: "Outrunner.jpg", artist: "1sfoerster", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Outrunner.jpg" },
  { k: 'fc', title: "Pixhawk.png", artist: "Pixhawk project authors", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Pixhawk.png" },
  { k: 'lipo', title: "Lithium polymer battery (11.1 volts).jpg", artist: "Achimd", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Lithium_polymer_battery_(11.1_volts).jpg" },
]

// The Lab projects of the DEXUS Lab app (exported from the app's guides, see the Lab section of its notes): the
// app's "Get the parts for this build" button opens /parts#lab-<id>.
type LabItem = { name: string; why: string; price: string | null; q: string; img: string | null; paths: string[] | null }
type LabProject = { id: string; title: string; tagline: string; level: string; time: string; cost: string; color: string; paths: { id: string; title: string }[]; parts: LabItem[]; tools: LabItem[] }
const projects = labParts as LabProject[]

const ORANGE = '#F97316'

function BuyButton({ q, label = 'Buy on Amazon', big = false }: { q: string; label?: string; big?: boolean }) {
  return (
    <a href={buy(q)} target="_blank" rel="noopener noreferrer sponsored"
      className={`inline-flex items-center justify-center gap-2 rounded-full text-white font-bold shrink-0 transition-[filter] hover:brightness-110 shadow-[0_4px_14px_rgba(249,115,22,0.35)] ${big ? 'h-12 px-6 text-[15px]' : 'h-10 px-4 text-[13.5px]'}`}
      style={{ background: ORANGE }}>
      <ShoppingCart size={big ? 18 : 15} /> {label}
    </a>
  )
}

function Thumb({ img, alt, big = false }: { img: string | null; alt: string; big?: boolean }) {
  const box = big ? 'w-[76px] h-[76px]' : 'w-14 h-14 sm:w-16 sm:h-16'
  return img ? (
    <img src={`/parts/${img}.jpg`} alt={`${alt} (example photo)`} loading="lazy" className={`${box} rounded-[12px] object-cover border shrink-0 bg-white`} style={{ borderColor: C.border }} />
  ) : (
    <span className={`${box} rounded-[12px] border shrink-0 flex items-center justify-center`} style={{ borderColor: C.border, background: '#F8FAFC' }}><Package size={22} color="#94A3B8" /></span>
  )
}

function ItemRow({ it }: { it: LabItem }) {
  return (
    <li className="flex items-center gap-3 sm:gap-4 py-3.5 border-b last:border-b-0" style={{ borderColor: C.border }}>
      <Thumb img={it.img} alt={it.name} />
      <div className="flex-1 min-w-0">
        <p className="text-[15px] font-semibold leading-snug" style={{ color: C.navy }}>{it.name}</p>
        <p className="text-[13px] leading-snug mt-0.5 line-clamp-2" style={{ color: C.soft }}>{it.why}</p>
        {it.price && <p className="text-[13px] font-bold mt-1" style={{ color: '#0F766E' }}>{it.price}</p>}
      </div>
      <BuyButton q={it.q} label="Buy" />
    </li>
  )
}

function ProjectCard({ p }: { p: LabProject }) {
  const kit = p.parts.find((i) => i.paths?.length === 1 && i.paths[0] === 'kit')
  const each = p.parts.filter((i) => i !== kit && !(i.paths?.length === 1 && i.paths[0] === 'kit'))
  return (
    <article id={`lab-${p.id}`} className="bg-white rounded-[22px] border overflow-hidden shadow-[0_6px_24px_rgba(14,31,61,0.08)] scroll-mt-28 grid lg:grid-cols-[400px_1fr]" style={{ borderColor: C.border }}>
      <div className="relative" style={{ background: C.navy }}>
       <div className="relative h-[270px] lg:h-[600px] lg:sticky lg:top-[68px] overflow-hidden">
        <img src={`/lab/${p.id}.webp`} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(8,18,37,0.05) 30%, rgba(8,18,37,0.92) 100%)' }} />
        <div className="absolute left-0 right-0 bottom-0 p-6">
          <h3 className="display text-white text-[32px] leading-tight">{p.title}</h3>
          <p className="text-[14.5px] text-[#D6DEEA] mt-1.5">{p.tagline}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {[p.level, p.time, p.cost].map((x) => (
              <span key={x} className="text-[12px] font-semibold text-white rounded-full px-3 py-1 border border-white/25 bg-white/10">{x}</span>
            ))}
          </div>
        </div>
        <div className="absolute left-0 right-0 bottom-0 h-1" style={{ background: p.color }} />
       </div>
      </div>

      <div className="p-6 lg:p-8">
        {kit && (
          <div className="rounded-[18px] p-5 flex flex-col sm:flex-row sm:items-center gap-4 mb-6" style={{ background: '#FFF7ED', border: '1px solid #FED7AA' }}>
            <Thumb img={kit.img} alt={kit.name} big />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: '#C2410C' }}>Easiest way · one box</p>
              <p className="text-[17px] font-semibold mt-1" style={{ color: C.navy }}>{kit.name}</p>
              <p className="text-[13.5px] mt-0.5" style={{ color: C.soft }}>{kit.why}{kit.price ? ` · ${kit.price}` : ''}</p>
            </div>
            <BuyButton q={kit.q} label="Buy the kit" big />
          </div>
        )}

        <p className="text-[12px] font-bold tracking-[0.12em] uppercase" style={{ color: C.soft }}>{kit ? 'Or buy each part' : 'The parts'}</p>
        <ul className="mt-1">{each.map((it) => <ItemRow key={it.name} it={it} />)}</ul>

        {p.tools.length > 0 && (
          <details className="mt-4 group">
            <summary className="cursor-pointer list-none flex items-center gap-2 text-[14px] font-semibold" style={{ color: C.navyLight }}>
              <Wrench size={15} color={C.blue} /> Tools you&apos;ll need ({p.tools.length})
              <span className="text-[12.5px] font-normal" style={{ color: C.soft }}>· tap to see</span>
            </summary>
            <ul className="mt-1">{p.tools.map((it) => <ItemRow key={it.name} it={it} />)}</ul>
          </details>
        )}

        <a href={contact.dexusLab} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-center gap-3 rounded-[14px] p-4 hover:brightness-110" style={{ background: C.navy }}>
          <Smartphone size={20} color="#93C5FD" />
          <span className="flex-1 text-[14px] text-white"><b>Step-by-step guide</b> <span className="text-[#B6C3D9]">with wiring diagrams and 3D, in the DEXUS Lab app (Lab tab)</span></span>
          <ArrowRight size={16} color="#fff" />
        </a>
      </div>
    </article>
  )
}

export default function PartsPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 grid-tex overflow-hidden">
        <div className="absolute inset-0 hero-bg z-0" />
        <Backdrop src="https://images.unsplash.com/photo-1553406830-ef2513450d76?w=1800&h=1000&fit=crop" opacity={0.26} position="50% 50%" priority />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10">
          <Reveal><Eyebrow num="01" label="Parts" className="mb-12" /></Reveal>
          <Reveal delay={90}>
            <h1 className="display text-[var(--ink)] text-[clamp(2.5rem,6.5vw,5rem)] max-w-[18ch]">
              Everything you need to <span className="text-[var(--blue)]">build it</span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="text-[#c9d1de] text-[18px] leading-[1.75] mt-8 max-w-2xl">
              Choose what you&apos;re building. Press the orange <b className="text-white">Buy</b> button next to each part. Then build it step by step with Dexus in the DEXUS Lab app.
            </p>
          </Reveal>
          <Reveal delay={230}>
            <div className="flex flex-wrap gap-3 mt-10">
              <a href="#projects" className="inline-flex items-center gap-2 h-13 px-7 py-3.5 rounded-full text-white text-[16px] font-bold hover:brightness-110 shadow-[0_6px_20px_rgba(249,115,22,0.4)]" style={{ background: ORANGE }}>
                <ShoppingCart size={18} /> Shop by project <ArrowDown size={16} />
              </a>
              <a href="#courses" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-[16px] font-semibold border border-white/25 hover:border-white/60">
                <GraduationCap size={18} /> Shop by course
              </a>
            </div>
          </Reveal>
          <Reveal delay={290}>
            <div className="flex flex-wrap gap-2.5 mt-8">
              {projects.map((p) => (
                <a key={p.id} href={`#lab-${p.id}`} className="flex items-center gap-2 text-[13.5px] text-[#dfe4ee] border border-[var(--hair-2)] rounded-full pl-1.5 pr-4 py-1.5 hover:border-[var(--blue)] transition-colors">
                  <img src={`/lab/${p.id}.webp`} alt="" className="w-7 h-7 rounded-full object-cover" />
                  {p.title}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-16" style={{ background: C.page }}>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <h2 className="display text-[30px]" style={{ color: C.navy }}>How it works</h2>
          <ol className="grid gap-4 md:grid-cols-3 mt-6">
            {[
              [Package, 'Pick your project', 'Each project below lists exactly the parts its guide uses. Nothing extra.'],
              [MousePointerClick, 'Press "Buy"', 'Each orange button opens that part on Amazon. Check the reviews, add it to your cart.'],
              [Smartphone, 'Build it with Dexus', 'Open the same project in the app’s Lab tab: every step, with photos, wiring diagrams and 3D.'],
            ].map(([Icon, t, d]: any, i) => (
              <li key={t} className="bg-white rounded-[18px] border p-6 flex gap-4" style={{ borderColor: C.border }}>
                <span className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-white text-[18px] font-bold" style={{ background: i === 1 ? ORANGE : C.blue }}>{i + 1}</span>
                <div>
                  <p className="text-[17px] font-semibold flex items-center gap-2" style={{ color: C.navy }}><Icon size={17} color={i === 1 ? ORANGE : C.blue} /> {t}</p>
                  <p className="text-[14px] leading-relaxed mt-1" style={{ color: C.soft }}>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-6 text-[13.5px]" style={{ color: C.navyLight }}>
            {['Picked by an engineer for each project', 'Sold and shipped by Amazon', 'Fast delivery and easy returns'].map((x) => (
              <span key={x} className="inline-flex items-center gap-2"><Check size={15} color="#16A34A" /> {x}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="pb-16 lg:pb-20 scroll-mt-24" style={{ background: C.page }}>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <p className="text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: ORANGE }}>Shop by project</p>
          <h2 className="display text-[clamp(2rem,4vw,2.75rem)] leading-tight mt-2" style={{ color: C.navy }}>What are you building?</h2>
          <p className="text-[15.5px] mt-2 max-w-2xl" style={{ color: C.soft }}>The same projects as the Lab in the DEXUS Lab app. Prices are rough ranges to help you plan.</p>
          <div className="grid gap-8 mt-8">
            {projects.map((p) => <Reveal key={p.id}><ProjectCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section id="courses" className="py-16 lg:py-20 scroll-mt-24 border-t" style={{ background: C.page, borderColor: C.border }}>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <p className="text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: C.blue }}>Shop by course</p>
          <h2 className="display text-[clamp(2rem,4vw,2.75rem)] leading-tight mt-2 mb-8" style={{ color: C.navy }}>Kits for the courses</h2>

          <div className="grid gap-6 lg:grid-cols-2">
            {kits.map((k, i) => (
              <Reveal key={k.id} delay={60 * (i % 2)}>
                <div id={k.id} className="bg-white rounded-[20px] border shadow-[0_4px_16px_rgba(14,31,61,0.08)] h-full flex flex-col scroll-mt-28" style={{ borderColor: C.border }}>
                  <div className="p-6 flex items-center gap-4 border-b" style={{ borderColor: C.border }}>
                    <img src={`/courses/${k.cover}.jpg`} alt="" className="w-16 h-16 rounded-[14px] object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: C.blue }}>{k.course}</p>
                      <h3 className="display text-[26px] leading-tight mt-1" style={{ color: C.navy }}>{k.title}</h3>
                    </div>
                  </div>
                  <p className="px-6 pt-5 text-[14.5px] leading-relaxed" style={{ color: C.soft }}>{k.why}</p>
                  <ul className="px-6 py-2 flex-1">
                    {k.items.map(([name, q, img, ch]) => (
                      <li key={name} className="flex items-center gap-4 py-3.5 border-b last:border-b-0" style={{ borderColor: C.border }}>
                        <Thumb img={img} alt={name} />
                        <div className="flex-1 min-w-0">
                          <p className="text-[15px] font-semibold leading-snug" style={{ color: C.navy }}>{name}</p>
                          <p className="text-[12.5px] mt-1 inline-flex items-center gap-1.5" style={{ color: C.soft }}>
                            <GraduationCap size={13} color={C.blue} /> Used in: {ch}
                          </p>
                        </div>
                        <BuyButton q={q} label="Buy" />
                      </li>
                    ))}
                  </ul>
                  <div className="p-6 pt-3 flex flex-wrap items-center justify-between gap-4">
                    <BuyButton q={k.kitQ} label="Buy the whole kit" big />
                    {k.book && (
                      <Link href="/store" className="inline-flex items-center gap-2 text-[13px] font-semibold" style={{ color: C.navyLight }}>
                        <BookOpen size={15} color={C.blue} /> Go deeper: {k.book.title} <span className="font-normal" style={{ color: C.soft }}>· {k.book.status}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={60}>
              <div className="rounded-[20px] p-8 h-full flex flex-col justify-between gap-8 overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 100%)` }}>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#93C5FD]">DEXUS Lab app</p>
                  <h2 className="display text-white text-[30px] leading-tight mt-2">Learn it first, then build it</h2>
                  <p className="text-[15px] leading-relaxed mt-3 text-[#B6C3D9]">
                    Every part on this page is used in DEXUS Lab lessons and Lab projects, shown on real hardware in interactive 3D. The first two chapters of every course are free.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {['electronics', 'robotics', 'drones'].map((c) => (
                    <img key={c} src={`/courses/${c}.jpg`} alt="" className="w-full aspect-[4/3] object-cover rounded-[12px]" />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={contact.dexusLab} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 h-11 px-5 rounded-[12px] text-white text-[14px] font-semibold" style={{ background: C.blue }}>
                    Get the DEXUS Lab app <ArrowRight size={15} />
                  </a>
                  <Link href="/courses" className="inline-flex items-center h-11 px-5 rounded-[12px] text-white text-[14px] font-semibold border border-white/20 hover:border-white/50">
                    See the courses
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <p className="mt-12 text-[13px]" style={{ color: C.soft }}>
            As an Amazon Associate, DexAtomes earns from qualifying purchases. Prices and availability are set by the sellers. Photos are examples of each type of part; the product you buy may look different.
          </p>
          <details className="mt-3 text-[12px]" style={{ color: C.soft }}>
            <summary className="cursor-pointer">Photo credits</summary>
            <ul className="mt-2 space-y-1">
              {credits.map((c) => (
                <li key={c.k}>
                  <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline">{c.title}</a> by {c.artist}, {c.lic}, via Wikimedia Commons
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </>
  )
}
