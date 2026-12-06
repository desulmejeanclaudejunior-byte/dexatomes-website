import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck, Wrench } from 'lucide-react'
import Reveal from '@/components/Reveal'
import Eyebrow from '@/components/Eyebrow'
import Backdrop from '@/components/Backdrop'
import { contact } from '@/content/site'

export const metadata: Metadata = {
  title: 'Parts for DEXUS Lab students | DexAtomes',
  description: 'The boards, sensors, motors and tools used in the DEXUS Lab courses: Arduino, ESP32, robotics, drones and electronics kits.',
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
    id: 'iot', course: 'IoT Engineering', cover: 'iot-esp32', title: 'ESP32 IoT kit',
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

export default function PartsPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 grid-tex overflow-hidden">
        <div className="absolute inset-0 hero-bg z-0" />
        <Backdrop src="https://images.unsplash.com/photo-1553406830-ef2513450d76?w=1800&h=1000&fit=crop" opacity={0.26} position="50% 50%" priority />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10">
          <Reveal><Eyebrow num="01" label="Parts" className="mb-12" /></Reveal>
          <Reveal delay={90}>
            <h1 className="display text-[var(--ink)] text-[clamp(2.5rem,6.5vw,5rem)] max-w-[16ch]">
              Build it <span className="text-[var(--blue)]">for real</span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="text-[#b4bccb] text-[17px] leading-[1.85] mt-8 max-w-xl">
              The boards, sensors, motors and tools used in the DEXUS Lab courses, grouped by course. Learn it in the app, then build it on your desk.
            </p>
          </Reveal>
          <Reveal delay={230}>
            <div className="flex flex-wrap gap-2.5 mt-10">
              {kits.map((k) => (
                <a key={k.id} href={`#${k.id}`} className="text-[13px] text-[#dfe4ee] border border-[var(--hair-2)] rounded-full px-4 py-2 hover:border-[var(--blue)] transition-colors">
                  {k.title}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20" style={{ background: C.page }}>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="grid gap-4 sm:grid-cols-3 mb-10">
            {[
              [GraduationCap, 'Matched to the lessons', 'Each part shows the chapter that uses it'],
              [Wrench, 'Picked by an engineer', 'Only what you need for the course projects'],
              [ShieldCheck, 'Sold and shipped by Amazon', 'Fast delivery and easy returns'],
            ].map(([Icon, t, d]: any) => (
              <div key={t} className="flex items-center gap-4 bg-white rounded-[18px] border p-5" style={{ borderColor: C.border }}>
                <span className="w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0" style={{ background: '#EFF6FF' }}><Icon size={19} color={C.blue} /></span>
                <div>
                  <p className="text-[15px] font-semibold" style={{ color: C.navy }}>{t}</p>
                  <p className="text-[13px]" style={{ color: C.soft }}>{d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {kits.map((k, i) => (
              <Reveal key={k.id} delay={60 * (i % 2)}>
                <div id={k.id} className="bg-white rounded-[20px] border shadow-[0_4px_16px_rgba(14,31,61,0.08)] h-full flex flex-col scroll-mt-28" style={{ borderColor: C.border }}>
                  <div className="p-6 flex items-center gap-4 border-b" style={{ borderColor: C.border }}>
                    <img src={`/courses/${k.cover}.jpg`} alt="" className="w-16 h-16 rounded-[14px] object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: C.blue }}>{k.course}</p>
                      <h2 className="display text-[26px] leading-tight mt-1" style={{ color: C.navy }}>{k.title}</h2>
                    </div>
                  </div>
                  <p className="px-6 pt-5 text-[14.5px] leading-relaxed" style={{ color: C.soft }}>{k.why}</p>
                  <ul className="px-3 py-3 flex-1">
                    {k.items.map(([name, q, img, ch]) => (
                      <li key={name}>
                        <a href={buy(q)} target="_blank" rel="noopener noreferrer sponsored" className="group flex items-center gap-4 px-3 py-3 rounded-[14px] hover:bg-[#F8FAFC] transition-colors">
                          <img src={`/parts/${img}.jpg`} alt={`${name} (example photo)`} loading="lazy" className="w-16 h-16 rounded-[12px] object-cover border shrink-0" style={{ borderColor: C.border }} />
                          <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-semibold leading-snug" style={{ color: C.navy }}>{name}</p>
                            <p className="text-[12.5px] mt-1 inline-flex items-center gap-1.5" style={{ color: C.soft }}>
                              <GraduationCap size={13} color={C.blue} /> Used in: {ch}
                            </p>
                          </div>
                          <span className="shrink-0 text-[13px] font-semibold text-white rounded-full px-4 py-2 group-hover:brightness-110" style={{ background: C.blue }}>See prices</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="p-6 pt-2 flex flex-wrap items-center justify-between gap-4">
                    <a href={buy(k.kitQ)} target="_blank" rel="noopener noreferrer sponsored" className="inline-flex items-center gap-2 h-11 px-5 rounded-[12px] text-white text-[14px] font-semibold hover:brightness-125" style={{ background: C.navy }}>
                      <Wrench size={15} /> Get the whole kit
                    </a>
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
                    Every part on this page is used in DEXUS Lab lessons, shown on real hardware in interactive 3D. The first two chapters of every course are free.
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
                    See the 14 courses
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
