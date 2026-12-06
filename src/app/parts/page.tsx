import type { Metadata } from 'next'
import Reveal from '@/components/Reveal'
import Eyebrow from '@/components/Eyebrow'
import Backdrop from '@/components/Backdrop'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { contact } from '@/content/site'

export const metadata: Metadata = {
  title: 'Parts for DEXUS Lab students | DexAtomes',
  description: 'The boards, sensors, motors and tools used in the DEXUS Lab courses: Arduino, ESP32, robotics, drones and electronics kits.',
}

// Amazon Associates tag: paste yours here (e.g. "dexatomes-20") and every sale through these links pays a commission.
const AMAZON_TAG = 'dexatomes20-20'
const buy = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}${AMAZON_TAG ? `&tag=${AMAZON_TAG}` : ''}`

const kits: { id: string; course: string; title: string; why: string; items: [string, string, string][] }[] = [
  {
    id: 'electronics', course: 'Electronics & Circuit Design', title: 'Electronics starter kit',
    why: 'Everything to build the circuits from the lessons on a breadboard and measure them.',
    items: [
      ['Arduino Uno compatible starter kit', 'arduino uno starter kit breadboard', 'uno'],
      ['Digital multimeter', 'digital multimeter auto ranging', 'dmm'],
      ['Resistor, capacitor and LED assortment', 'resistor capacitor led assortment kit', 'resistors'],
      ['Soldering iron station', 'soldering iron station temperature control', 'solder'],
    ],
  },
  {
    id: 'embedded', course: 'Embedded Systems Engineering', title: 'Embedded systems kit',
    why: 'A real microcontroller, a debugger and a logic analyzer: the tools used in industry.',
    items: [
      ['STM32 development board', 'stm32 nucleo development board', 'stm32'],
      ['8-channel USB logic analyzer', 'usb logic analyzer 24mhz 8 channel', 'logic'],
      ['USB to UART adapter', 'usb to ttl serial adapter cp2102', 'uart'],
      ['Jumper wire set', 'dupont jumper wires kit', 'jumper'],
    ],
  },
  {
    id: 'iot', course: 'IoT Engineering', title: 'ESP32 IoT kit',
    why: 'Wi-Fi and Bluetooth boards with the sensors used in the IoT projects.',
    items: [
      ['ESP32 development boards (pack)', 'esp32 devkit v1 development board', 'esp32'],
      ['Sensor kit (temperature, humidity, motion, light)', 'esp32 sensor kit 37 in 1', 'sensors'],
      ['0.96 inch OLED displays', '0.96 oled display i2c ssd1306', 'oled'],
      ['Relay modules', '5v relay module 2 channel', 'relay'],
    ],
  },
  {
    id: 'robotics', course: 'Robotics Engineering', title: 'Robotics kit',
    why: 'Motors, drivers and a chassis to build the robots from the course.',
    items: [
      ['Robot car chassis kit', 'arduino robot car chassis kit 4wd', 'chassis'],
      ['Servo motors (SG90 / MG996R)', 'mg996r servo motor', 'servo'],
      ['Motor driver boards', 'l298n motor driver', 'l298n'],
      ['Ultrasonic distance sensors', 'hc-sr04 ultrasonic sensor', 'hcsr04'],
    ],
  },
  {
    id: 'drones', course: 'Drone Engineering & Piloting', title: 'Drone builder parts',
    why: 'The frame, motors and electronics to build and fly your own quadcopter.',
    items: [
      ['5 inch FPV drone frame', '5 inch fpv drone frame carbon', 'frame'],
      ['Brushless motors and ESC set', 'fpv brushless motor 2207 esc', 'motor'],
      ['Flight controller stack', 'f7 flight controller stack', 'fc'],
      ['LiPo batteries and safe charger', '4s lipo battery charger balance', 'lipo'],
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
            <p className="text-[var(--muted)] text-[17px] leading-[1.85] mt-8 max-w-xl">
              The boards, sensors, motors and tools used in the DEXUS Lab courses, grouped by course. Learn it in the app, then build it on your desk.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-24 hair-t">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 grid gap-8 md:grid-cols-2">
          {kits.map((k, i) => (
            <Reveal key={k.id} delay={60 * i}>
              <div id={k.id} className="border border-[var(--hair-2)] rounded-2xl p-8 h-full scroll-mt-28">
                <p className="text-[13px] tracking-wide uppercase text-[var(--blue)]">{k.course}</p>
                <h2 className="text-[var(--ink)] text-2xl font-semibold mt-2">{k.title}</h2>
                <p className="text-[var(--muted)] mt-3 leading-relaxed">{k.why}</p>
                <ul className="mt-6 space-y-3">
                  {k.items.map(([name, q, img]) => (
                    <li key={name} className="flex items-center gap-4">
                      <a href={buy(q)} target="_blank" rel="noopener noreferrer sponsored" className="relative shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-white border border-[var(--hair-2)]">
                        <img src={`/parts/${img}.jpg`} alt={`${name} (example photo)`} loading="lazy" className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 inset-x-0 bg-black/55 text-white text-[9px] text-center py-0.5">Example</span>
                      </a>
                      <span className="flex-1 text-[var(--ink)]">{name}</span>
                      <a href={buy(q)} target="_blank" rel="noopener noreferrer sponsored" className="shrink-0 text-sm font-semibold text-white bg-[var(--blue)] rounded-full px-4 py-2">
                        See prices
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal delay={300}>
            <div className="relative rounded-2xl p-8 h-full overflow-hidden border border-[var(--blue)]/40 bg-gradient-to-br from-[var(--blue)]/15 to-transparent flex flex-col justify-between gap-8">
              <div>
                <p className="text-[13px] tracking-wide uppercase text-[var(--blue)]">DEXUS Lab app</p>
                <h2 className="text-[var(--ink)] text-2xl font-semibold mt-2">Learn it first, then build it</h2>
                <p className="text-[var(--muted)] mt-3 leading-relaxed">
                  Every part on this page is used in DEXUS Lab lessons, shown on real hardware in interactive 3D.
                  The first two chapters of every course are free.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a href={contact.dexusLab} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                  Get the DEXUS Lab app <ArrowRight size={14} />
                </a>
                <Link href="/courses" className="btn btn-ghost">See the 14 courses</Link>
              </div>
            </div>
          </Reveal>
        </div>
        <p className="max-w-[1400px] mx-auto px-6 sm:px-10 mt-12 text-[13px] text-[var(--muted)]">
          As an Amazon Associate, DexAtomes earns from qualifying purchases. Prices and availability are set by the sellers. Photos are examples of each type of part; the product you buy may look different.
        </p>
        <details className="max-w-[1400px] mx-auto px-6 sm:px-10 mt-4 text-[12px] text-[var(--muted)]">
          <summary className="cursor-pointer">Photo credits</summary>
          <ul className="mt-2 space-y-1">
            {credits.map((c) => (
              <li key={c.k}>
                <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline">{c.title}</a> by {c.artist}, {c.lic}, via Wikimedia Commons
              </li>
            ))}
          </ul>
        </details>
      </section>
    </>
  )
}
