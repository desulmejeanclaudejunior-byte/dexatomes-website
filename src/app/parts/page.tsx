import type { Metadata } from 'next'
import Reveal from '@/components/Reveal'
import Eyebrow from '@/components/Eyebrow'
import Backdrop from '@/components/Backdrop'

export const metadata: Metadata = {
  title: 'Parts for DEXUS Lab students | DexAtomes',
  description: 'The boards, sensors, motors and tools used in the DEXUS Lab courses: Arduino, ESP32, robotics, drones and electronics kits.',
}

// Amazon Associates tag: paste yours here (e.g. "dexatomes-20") and every sale through these links pays a commission.
const AMAZON_TAG = 'dexatomes20-20'
const buy = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}${AMAZON_TAG ? `&tag=${AMAZON_TAG}` : ''}`

const kits: { id: string; course: string; title: string; why: string; items: [string, string][] }[] = [
  {
    id: 'electronics', course: 'Electronics & Circuit Design', title: 'Electronics starter kit',
    why: 'Everything to build the circuits from the lessons on a breadboard and measure them.',
    items: [
      ['Arduino Uno compatible starter kit', 'arduino uno starter kit breadboard'],
      ['Digital multimeter', 'digital multimeter auto ranging'],
      ['Resistor, capacitor and LED assortment', 'resistor capacitor led assortment kit'],
      ['Soldering iron station', 'soldering iron station temperature control'],
    ],
  },
  {
    id: 'embedded', course: 'Embedded Systems Engineering', title: 'Embedded systems kit',
    why: 'A real microcontroller, a debugger and a logic analyzer: the tools used in industry.',
    items: [
      ['STM32 development board', 'stm32 nucleo development board'],
      ['8-channel USB logic analyzer', 'usb logic analyzer 24mhz 8 channel'],
      ['USB to UART adapter', 'usb to ttl serial adapter cp2102'],
      ['Jumper wire set', 'dupont jumper wires kit'],
    ],
  },
  {
    id: 'iot', course: 'IoT Engineering', title: 'ESP32 IoT kit',
    why: 'Wi-Fi and Bluetooth boards with the sensors used in the IoT projects.',
    items: [
      ['ESP32 development boards (pack)', 'esp32 devkit v1 development board'],
      ['Sensor kit (temperature, humidity, motion, light)', 'esp32 sensor kit 37 in 1'],
      ['0.96 inch OLED displays', '0.96 oled display i2c ssd1306'],
      ['Relay modules', '5v relay module 2 channel'],
    ],
  },
  {
    id: 'robotics', course: 'Robotics Engineering', title: 'Robotics kit',
    why: 'Motors, drivers and a chassis to build the robots from the course.',
    items: [
      ['Robot car chassis kit', 'arduino robot car chassis kit 4wd'],
      ['Servo motors (SG90 / MG996R)', 'mg996r servo motor'],
      ['Motor driver boards', 'l298n motor driver'],
      ['Ultrasonic distance sensors', 'hc-sr04 ultrasonic sensor'],
    ],
  },
  {
    id: 'drones', course: 'Drone Engineering & Piloting', title: 'Drone builder parts',
    why: 'The frame, motors and electronics to build and fly your own quadcopter.',
    items: [
      ['5 inch FPV drone frame', '5 inch fpv drone frame carbon'],
      ['Brushless motors and ESC set', 'fpv brushless motor 2207 esc'],
      ['Flight controller stack', 'f7 flight controller stack'],
      ['LiPo batteries and safe charger', '4s lipo battery charger balance'],
    ],
  },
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
              <div id={k.id} className="border border-[var(--line,#e5e7eb)] rounded-2xl p-8 h-full scroll-mt-28">
                <p className="text-[13px] tracking-wide uppercase text-[var(--blue)]">{k.course}</p>
                <h2 className="text-[var(--ink)] text-2xl font-semibold mt-2">{k.title}</h2>
                <p className="text-[var(--muted)] mt-3 leading-relaxed">{k.why}</p>
                <ul className="mt-6 space-y-3">
                  {k.items.map(([name, q]) => (
                    <li key={name} className="flex items-center justify-between gap-4">
                      <span className="text-[var(--ink)]">{name}</span>
                      <a href={buy(q)} target="_blank" rel="noopener noreferrer sponsored" className="shrink-0 text-sm font-semibold text-white bg-[var(--blue)] rounded-full px-4 py-2">
                        See prices
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="max-w-[1400px] mx-auto px-6 sm:px-10 mt-12 text-[13px] text-[var(--muted)]">
          As an Amazon Associate, DexAtomes earns from qualifying purchases. Prices and availability are set by the sellers.
        </p>
      </section>
    </>
  )
}
