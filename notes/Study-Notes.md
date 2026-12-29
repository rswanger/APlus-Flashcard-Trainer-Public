# CompTIA A+ Core 1 Study Notes

Independent study summaries (modules 2-5). Adapted from personal learning notes with technical corrections. Course images and transcripts are not included; examples are generic. Not affiliated with CompTIA and not a substitute for the official exam objectives or manufacturer service instructions.

Learning inspiration: Mike Meyers CompTIA A+ course lectures (Packt); technical references are linked where available. The numbering follows the study sequence, not the official exam objectives.

## Troubleshooting Theory

Always consider corporate policies, procedures, and impacts before implementing changes.

#### The Six-Step Troubleshooting Method

#### Step 1. Identify the problem

Ask the end user what happened, what they were doing before the issue occurred, and whether it has happened before.

Ask about environmental or infrastructure changes.

Review system and application logs.

#### Step 2. Establish a theory of probable cause

Question the obvious; consult the knowledge base or research the issue as needed.

#### Step 3. Test the theory to determine the cause

If the theory is not correct, establish a new theory.

Escalate the issue, if necessary.

#### Step 4. Plan and implement the solution

#### Step 5. Verify full system functionality

If applicable, implement preventative measures.

#### Step 6. Document findings, actions, outcomes, and lessons learned

#### Quick Recap

| 1. Identify | Identify the problem. |
| --- | --- |
| 2. Theory | Establish a theory of probable cause. |
| 3. Test | Test the theory to determine the cause. |
| 4. Plan | Plan the fix and implement it, following applicable change controls. |
| 5. Verify | Verify full functionality and implement preventative measures, if applicable. |
| 6. Document | Record findings, actions, outcomes, and lessons learned. |

Exam note: The six-step method is a job-readiness practice; the 220-1201 exam assesses troubleshooting, not memorization of the method itself. [CompTIA 220-1201 objectives](https://assets.ctfassets.net/82ripq7fjls2/1oSdlyujpaX3GrM0rir6Ge/91afb2be72785281e8fb4c0d9a70c6f4/CompTIA-A-220-1201-Exam-Objectives-3.0.pdf)

## Module 3 — PC Components

### 3.1 Primary PC Components

#### Internal components

| Component | Notes |
| --- | --- |
| CPU | LGA: pins in socket, pads on CPU. PGA: pins on CPU, holes in socket. BGA: soldered directly. |
| Motherboard | ATX, micro-ATX, and Mini-ITX form factors. |
| PSU | Power supply unit. |
| GPU | Graphics processing unit. |
| RAM | Random access memory. |
| Storage | SSD and HDD. |
| System unit | The case that houses the PC components. |

#### External peripherals

Monitor

Keyboard and mouse

Printer

Speakers and headphones

Controllers

External hard drives

Webcam and microphones

### 3.2 Touring the PC

#### Case types and form factors

Closed towers: The standard enclosed PC case.

Open towers: An open-frame case.

| Case type | Motherboard form factors (examples from notes) |
| --- | --- |
| Full tower | E-ATX (Extended ATX). |
| Mid tower | ATX or E-ATX. |
| Mini tower | ATX or micro-ATX. |
| Small form factor (SFF) | Compact designs, including Mini-ITX. |

Check the specific case specifications for supported motherboard sizes.

#### Peripheral cables

USB Type-A: Standard rectangular USB connector.

USB Type-B: Square-shaped USB connector.

USB Type-C: A reversible oval connector. The connector shape does not determine speed, power, or video capabilities.

Display connectors: HDMI, DisplayPort, and VGA (Video Graphics Array).

Thunderbolt: Transfers data, video, and power; Thunderbolt 3 and later use USB-C, but not every USB-C port supports Thunderbolt.

Reference: [Intel: Thunderbolt vs. USB-C](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/thunderbolt-4-vs-usb-c.html)

#### Audio ports

3.5 mm jack: Often color-coded by audio function.

TOSLINK: Optical audio connector with a distinctive square shape and angled corners, used in audio systems.

### 3.3 What Is a Computer?

A typical PC contains a motherboard, CPU, RAM, storage, and an operating system (OS).

Storage (SSD/HDD): Nonvolatile storage for persistent data such as files, programs, games, documents, and pictures.

RAM (Random Access Memory): Volatile memory; its contents are lost when power is removed. It holds the programs and data the CPU is actively using. When data is saved, it is written back to persistent storage.

CPU: Executes instructions and performs processing.

Motherboard: Connects components to each other through buses and interconnects.

Operating system (OS): Examples include Windows, macOS, and Linux.

Computers can include desktops, refrigerators, TVs, watches, and phones. Embedded computers may integrate these parts and run firmware without a conventional OS.

### Module 3 — Acronyms and Key Terms

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| PC | Personal Computer — general-purpose computer for an individual user. |
| ATX | Advanced Technology Extended — standard desktop motherboard form factor. |
| E-ATX | Extended ATX — larger ATX-family motherboard; check case support. |
| microATX / Mini-ITX | Motherboard form factors — compact board designs; verify dimensions and mounting. |
| SFF | Small Form Factor — compact computer or case design. |
| CPU | Central Processing Unit — executes program instructions. |
| GPU | Graphics Processing Unit — processes graphics and parallel workloads. |
| PSU | Power Supply Unit — converts incoming power to usable PC power. |
| RAM | Random Access Memory — volatile working memory. |
| SSD | Solid-State Drive — nonvolatile flash storage. |
| HDD | Hard Disk Drive — nonvolatile magnetic storage with moving parts. |
| OS | Operating System — manages hardware and applications. |
| USB | Universal Serial Bus — data and power interface; A/B/C are connector shapes. |
| HDMI | High-Definition Multimedia Interface — digital video and audio. |
| DP | DisplayPort — digital display interface. |
| VGA | Video Graphics Array — legacy analog video. |
| TOSLINK | Toshiba Link — optical digital audio connection. |
| Thunderbolt | High-speed interface — data/video/power; not every USB-C port supports it. |
| LGA / PGA / BGA | Land / Pin / Ball Grid Array — socket or package contact designs, detailed in Module 4. |
| Form factor | Physical design standard — size, mounting, and other compatibility constraints. |
| Volatile / nonvolatile | Memory persistence — RAM loses contents without power; SSD/HDD retain saved data. |

Reference: [ATX definition](https://techterms.com/definition/atx)

Reference: [TOSLINK definition](https://www.soundonsound.com/glossary/toslink)

## Module 4 — CPU

### 4.1 What Is a CPU?

#### 1. Central Processing Unit (CPU)

Executes program instructions and processes data.

Performs arithmetic and logical operations.

Uses binary (1s and 0s) to represent instructions and data.

Can perform billions of operations per second.

#### 2. Binary and Data Transmission

Bit: A single binary value (0 or 1).

Byte: A group of 8 bits.

External Data Bus (EDB): Carries data between the CPU and other components. Modern systems use multiple buses and interconnects.

Machine Language: Binary instructions a CPU can execute directly.

Instruction Set: The collection of instructions a CPU understands.

#### 3. Internal CPU Components

| CPU |  |
| --- | --- |
| Control Unit (CU) / Directs instruction execution | Arithmetic Logic Unit (ALU) / Performs math and logic |
| Registers / Extremely fast temporary storage | Cache / Fast-access storage for data and instructions |
| Data bus / system interconnect  ↕ |  |

Simplified CPU component diagram (not a physical layout).

Clock: Synchronizes CPU operations.

AX, BX, CX and DX: Examples of x86 general-purpose registers; useful context, not a priority for memorization.

#### 4. CPU Instruction Processing

The basic instruction cycle can be understood in four stages:

| 1. Fetch | Retrieve an instruction. |
| --- | --- |
| 2. Decode | Determine what the instruction means. |
| 3. Execute | Perform the requested operation. |
| 4. Store | Save the result when required. |

#### 5. CPU Clock Speed

Measured in hertz (Hz).

1 MHz = 1 million clock cycles per second.

1 GHz = 1 billion clock cycles per second.

Instructions may require multiple clock cycles; modern CPUs may also process multiple instructions in a single cycle.

Higher clock speed does not necessarily mean better overall performance.

#### 6. Pipelining

Pipelining allows a CPU to process different stages of multiple instructions simultaneously, increasing instruction throughput.

| Cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Instr. 1 | F | D | E | S |  |  |  |
| Instr. 2 |  | F | D | E | S |  |  |
| Instr. 3 |  |  | F | D | E | S |  |
| Instr. 4 |  |  |  | F | D | E | S |

F = Fetch; D = Decode; E = Execute; S = Store

Multiple instructions are in progress at the same time.

Different pipeline stages perform different tasks.

A CPU core is an independent processing unit that can contain one or more instruction pipelines.

Important distinction: A pipeline and a core are not the same thing.

### 4.2 CPU Characteristics and Architectures

#### 1. Instruction Set Architecture (ISA)

An ISA defines the instructions a processor understands and the behavior software can expect. Software must be compiled for the target ISA or use emulation or translation.

CISC (Complex Instruction Set Computing): Rich instruction set with instructions that can perform complex operations. x86 and x64 are CISC architectures.

RISC (Reduced Instruction Set Computing): Emphasizes simpler instructions and efficient execution. ARM is an example.

#### 2. x86, x64, and ARM

| Architecture | Characteristics | Common uses |
| --- | --- | --- |
| x86 (32-bit) | Intel 8086 originated in 1978; later extended to 32-bit. CISC. Often called IA-32 when referring to 32-bit x86. | Legacy PCs, operating systems, and software. |
| x64 (64-bit) | 64-bit extension of x86, introduced by AMD; also called AMD64 or x86-64. CISC. | Most modern Intel/AMD desktops, laptops, workstations, and servers. |
| ARM | RISC family; available in 32-bit and 64-bit variants. Emphasizes energy-efficient designs. | Phones, tablets, IoT, laptops, desktops, and servers. |

#### 3. Addressing and Software Compatibility

32-bit addressing: 2³² byte addresses = 4 GiB (commonly called 4 GB). PAE can allow some 32-bit systems to address more physical RAM.

64-bit addressing: 2⁶⁴ byte addresses = 16 EiB (theoretical address space). Actual supported RAM is much lower and depends on CPU, motherboard, and OS.

x64 compatibility: Supports 64-bit code and can support older 32-bit code. x64 Windows runs many 32-bit applications but does not natively run 16-bit Windows programs.

Windows system type: Settings → System → About → Device specifications → System type.

References: [Intel x86 overview](https://www.intel.com/content/www/us/en/newsroom/tech101/client-computing/x86-architecture-foundation-of-modern-computing.html) | [AMD64 architecture manual](https://www.amd.com/content/dam/amd/en/documents/processor-tech-docs/programmer-references/24593.pdf) | [Arm RISC overview](https://www.arm.com/glossary/risc) | [Microsoft memory limits](https://learn.microsoft.com/en-us/windows/win32/memory/memory-limits-for-Windows-releases) | [Windows compatibility](https://learn.microsoft.com/en-us/windows/win32/winprog64/running-32-bit-applications) | [System type](https://support.microsoft.com/en-us/windows/experience/compatibility/32-bit-and-64-bit-windows-frequently-asked-questions)

#### 4. CPU Cores

Core: An independent processing unit within a CPU; it can execute an instruction stream.

Multicore CPU: Contains multiple cores, allowing independent work to run concurrently. More cores can improve parallel workloads and multitasking.

| Single core (1) | Dual core (2) | Quad core (4) |  |  |  |
| --- | --- | --- | --- | --- | --- |
| Core 1 |  | Core 1 | Core 2 | Core 1 | Core 2 |
|  |  |  |  | Core 3 | Core 4 |
| 1 core | 2 cores | 4 cores |  |  |  |

Simplified processor layouts showing individual physical cores (not memory channels).

Other common counts: Hexa-core (6) and octa-core (8). Core counts do not have to be powers of two.

More cores ≠ higher clock speed: Cores improve parallel processing capacity; clock frequency measures cycles per second.

#### 5. Clock Speed and CPU Performance

Hertz (Hz): One cycle per second; GHz means billions of cycles per second.

Example: A 3.5 GHz core runs at 3.5 billion cycles per second, not necessarily 3.5 billion instructions or tasks.

Instructions per cycle (IPC): Some instructions take multiple cycles; modern CPUs may also complete multiple instructions per cycle.

Performance: Depends on clock rate, core count, IPC, architecture, cache, workload, power, and cooling. Compare CPUs using workload-specific benchmarks.

#### 6. Choosing a CPU

| Factor | What to check |
| --- | --- |
| Compatibility | ISA and operating system/application support; motherboard and CPU socket compatibility. |
| Workload | Core count and single-core performance; benchmark relevant tasks. |
| System constraints | Supported RAM, power consumption, and cooling. |

References: [Intel CPU clock speed](https://www.intel.com/content/www/us/en/gaming/resources/cpu-clock-speed.html) | [Intel CPU selection and cores](https://www.intel.com/content/www/us/en/gaming/resources/gaming-cpu.html)

### 4.3 32-bit vs. 64-bit Architecture

CPU bitness: Describes the architecture’s native general-purpose register and address capabilities, not a universal data-transfer width.

Memory addressability: For byte-addressable memory, n address bits can distinguish 2ⁿ byte locations. 32 bits = 4 GiB; 64 bits = 16 EiB theoretically.

Bus types: The address bus identifies a location; the data bus transfers the contents. Their widths are separate characteristics.

Identify your system: Windows Settings → System → About → System type. On macOS use Apple menu → About This Mac; the terminal command sysctl -n machdep.cpu.brand_string reports the CPU model where supported, not the operating system bitness.

#### Address Buses, Data Buses, and Memory

#### 1. Address Space and Bus Width

| Address width | Unique byte addresses | Theoretical space |
| --- | --- | --- |
| 32 bits | 2³² = 4,294,967,296 | 4 GiB (≈ 4.29 GB) |
| 64 bits | 2⁶⁴ ≈ 18.45 × 10¹⁸ | 16 EiB (≈ 18.45 EB) |

Address width: Determines the number of distinct addresses that can be represented. An address identifies a byte location, not the contents of that location.

Practical limit: Actual physical and virtual address widths, installed RAM limits, and supported capacity depend on the CPU, motherboard, firmware, and OS.

#### 2. How the CPU Communicates with RAM

| CPU / memory controller | Address bus → Location to access | RAM |
| --- | --- | --- |
|  | Data bus ↔ Data being read or written |  |
|  | Control signals → Read/write operation |  |

Conceptual memory interface: modern systems use memory controllers and multiple interconnects.

Data bus width: 32 bits = 4 bytes per transfer; 64 bits = 8 bytes per transfer. At the same transfer rate, doubling the width doubles theoretical bandwidth.

Important: A 64-bit CPU does not necessarily have a 64-bit physical address bus, nor does its bitness dictate its memory-interface width or number of instructions per clock cycle.

#### 3. OS and Application Compatibility

| Operating system | 32-bit and 64-bit considerations |
| --- | --- |
| Windows | Windows 10 was available in both editions. Windows 11 is 64-bit only. x64 Windows runs many 32-bit apps, but needs compatible 64-bit drivers. |
| macOS | Mojave (10.14) was the last release that ran 32-bit apps, not a 32-bit OS. Catalina (10.15) and later do not run them natively. Modern Macs use 64-bit Intel or Apple silicon processors. |
| Linux | 32-bit and 64-bit availability varies by distribution and architecture. Many mainstream desktop distributions focus on 64-bit systems. |

#### 4. How to Identify CPU and OS Architecture

| Platform | Method | What to look for |
| --- | --- | --- |
| Windows | Settings → System → About → System type | OS bitness and processor architecture (x86, x64 or ARM64). |
| macOS | Apple menu → About This Mac; or system_profiler SPHardwareDataType | Chip (Apple silicon) or Intel processor. |
| Linux | lscpu; getconf LONG_BIT | CPU architecture and supported modes; getconf reports the current user-space word size. |

#### 5. 32-bit vs. 64-bit Performance and Security

Advantages of 64-bit: Much larger address space and support for modern software and operating systems.

Performance: Bitness alone does not guarantee superior speed or graphics performance. Workload, CPU architecture, GPU, memory and software matter.

Security: Modern 64-bit platforms can support protections such as address-space layout randomization and hardware-backed security features. The architecture alone does not guarantee security.

Compatibility: A 64-bit CPU does not automatically run every 32-bit app. The OS, ISA, libraries, drivers, and emulation or translation support matter.

References: [Intel 64/IA-32 architecture](https://software.intel.com/content/dam/www/public/us/en/documents/manuals/64-ia-32-architectures-software-developer-vol-1-manual.pdf); [Microsoft Windows compatibility](https://learn.microsoft.com/troubleshoot/windows-server/performance/compatibility-limitations-32-bit-programs-64-bit-system); [Apple 32-bit app compatibility](https://support.apple.com/en-us/103076); [Apple silicon identification](https://support.apple.com/en-us/116943); [Linux lscpu manual](https://www.man7.org/linux/man-pages/man1/lscpu.1.html)

### 4.4 Choosing the Right CPU

#### 1. Match the CPU to the Workload

| Use case | What to prioritize |
| --- | --- |
| Basic office / browsing | Adequate performance, efficiency, integrated graphics if needed. |
| Gaming | Strong per-core performance, cache, and a balanced GPU. |
| Video editing / rendering | More cores and threads, ample RAM, and suitable GPU acceleration. |
| Virtualization / lab work | Core count, threads, RAM capacity, and hardware virtualization. |
| Laptop / handheld | Battery life, heat output, sustained performance, and portability. |

#### 2. Compatibility Checklist

Socket: Match the exact CPU socket to the motherboard (e.g., AM4 vs. AM5). A shared socket alone does not guarantee compatibility.

Chipset and BIOS/UEFI: Check the motherboard manufacturer’s CPU support list and required firmware version.

Memory: Check the supported DDR generation, capacity, and speeds.

Power and cooling: Thermal design power (TDP) is a cooling-design target in watts, not an absolute maximum power draw. Check boost power, cooler mounting, and case clearance.

Graphics: Confirm whether the CPU has usable integrated graphics or needs a discrete GPU.

Budget and longevity: Balance the cost of CPU, motherboard, RAM, cooler, and PSU against actual needs. Consider upgrade paths and vendor support rather than assuming any PC is future-proof.

#### 3. CPU Shopping and Verification

Compatibility tools: PCPartPicker, PCBuilder, and BuildMyPC can narrow options. Confirm final compatibility using manufacturer specifications, not just a third-party recommendation.

References: [Intel TDP / processor base power](https://www.intel.com/content/www/us/en/support/articles/000055611/processors.html); [PCPartPicker](https://pcpartpicker.com/); [PCBuilder](https://pcbuilder.io/); [BuildMyPC](https://buildmypc.net/)

### 4.5 CPU Naming Conventions

#### 1. Reading a Processor Name

| Intel | Core | i9 | 12 | 900 | K |
| --- | --- | --- | --- | --- | --- |
| Brand | Family | Tier | Generation | Model | Suffix |

Intel Core i9-12900K: 12th-generation Core i9, unlocked.

| AMD | Ryzen | 9 | 5 | 950 | X |
| --- | --- | --- | --- | --- | --- |
| Brand | Family | Tier | Series | Model | Suffix |

AMD Ryzen 9 5950X: Ryzen 5000 desktop series, Zen 3 architecture.

Tier and model: Higher numbers often indicate a faster product within the same family and generation, but do not guarantee better results across generations or workloads.

Naming changes: Intel Core Ultra uses series-based names (e.g., Core Ultra 9 285K). AMD mobile and desktop naming rules can differ; check the exact specification.

#### 2. Common CPU Suffixes

| Intel suffix | Meaning | AMD suffix | Meaning |
| --- | --- | --- | --- |
| K | Unlocked multiplier | X | Performance-oriented model |
| F / KF | Needs discrete GPU; KF also unlocked | X3D | Additional 3D V-Cache |
| H / U | Mobile performance / efficiency | G | Desktop APU with integrated graphics |
| T | Power-optimized desktop | F | Typically needs discrete GPU |

Overclocking: Unlocked does not mean unlimited speed. Cooling, voltage, power, firmware, stability, and warranties constrain it.

Integrated graphics: A G suffix is not required for every AMD CPU with graphics; many AM5 processors include basic integrated graphics.

#### 3. Real Example: Ryzen 7 9800X3D

| AMD | Ryzen | 7 | 9800 | X3D |
| --- | --- | --- | --- | --- |
| Brand | Family | Tier | 9000 series model | 3D V-Cache |
| Specification | Example CPU |  |  |  |
| Architecture / ISA | Zen 5 / x86-64 |  |  |  |
| Cores / threads | 8 physical cores / 16 logical processors (SMT) |  |  |  |
| Clock speed | 4.7 GHz base; up to 5.2 GHz boost |  |  |  |
| Socket / memory | AM5 (LGA); DDR5 |  |  |  |
| TDP / L3 cache | 120 W / 96 MB |  |  |  |

Practical lookup: Search the exact CPU model on the manufacturer site or TechPowerUp CPU database. Compare cores, clocks, cache, socket, graphics, TDP, architecture, and release date.

References: [AMD 9800X3D specs](https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3d.html); [AMD 5950X specs](https://www.amd.com/en/products/processors/desktops/ryzen/5000-series/amd-ryzen-9-5950x.html); [Intel suffix guide](https://www.intel.com/content/www/us/en/support/articles/000058567/processors/intel-core-processors.html); [Intel Core Ultra naming](https://www.intel.com/content/www/us/en/support/articles/000097596/processors/intel-core-ultra-processors.html); [TechPowerUp CPU database](https://www.techpowerup.com/cpu-specs/)

### 4.6 CPU Cooling

#### 1. Why Heat Matters

Heat generation: CPUs and GPUs convert much of their electrical power into heat. Either may be the largest heat source, depending on the system and workload.

Thermal throttling: The CPU reduces frequency and/or power to stay within its temperature limits. If it cannot remain safe, protective shutdown may occur.

Symptoms: Reduced performance, fans running fast, freezes, crashes, or unexpected shutdowns. Normal temperatures vary by CPU and workload; compare against the specific model’s limits.

#### 2. Common Causes and Checks

| Possible cause | Check / corrective action |
| --- | --- |
| Dust or blocked vents | Power off; clear dust and obstructions. Prevent fans from spinning while cleaning. |
| Failed fan or pump | Inspect connections, RPM readings, fan operation, and pump operation. |
| Poor cooler contact | Check mounting pressure, thermal paste, and protective film removal. |
| High workload / malware | Use Task Manager to identify CPU/GPU usage; investigate abnormal processes. |
| Poor case airflow | Check intake/exhaust direction, cable obstructions, ambient temperature, and cooler capacity. |

#### 3. Air Cooling

| CPU / IHS | Thermal paste | Heat sink / heat pipes | Cooling fins | Fan / air |
| --- | --- | --- | --- | --- |

Heat transfer: CPU → thermal interface → heat sink → air.

IHS (integrated heat spreader): Metal lid that spreads heat from the CPU die to the cooler.

Thermal paste (TIM): Fills microscopic air gaps; use the cooler’s supplied paste or apply per instructions. Do not add extra paste if appropriate paste is already applied.

Heat sink: Usually copper and/or aluminum. Heat pipes transfer heat toward fins; fans move air across the fins.

Fan ratings: CFM measures airflow volume per minute; dBA describes A-weighted noise. Noise depends on distance, speed, and measurement conditions; no universal 25 dB cutoff.

#### 4. Liquid Cooling

| CPU / IHS | Heat via TIM → | Water block |
| --- | --- | --- |
| Water block | Warm coolant → | Radiator / fans |
| Radiator | Cooled coolant → | Water block |

Heat enters the water block through TIM. The radiator releases heat to air; the pump circulates coolant through the closed loop.

| Cooling type | Key characteristics |
| --- | --- |
| AIO (all-in-one) | Sealed, preassembled loop with block, pump, tubing, radiator, and fans. Usually little maintenance. |
| Custom loop | Separate configurable parts; usually includes a reservoir for filling and bleeding. Requires more planning and maintenance. |
| Phase-change | Refrigeration cycle cools the processor using changes of refrigerant state. Specialized and uncommon. |
| Chiller | Actively cools liquid using refrigeration; specialized, with condensation risk below ambient temperature. |

#### 5. Choosing a Cooler

Air cooling: Usually simpler, lower maintenance, and fewer failure points.

Liquid cooling: Can offer high heat-dissipation capacity and convenient radiator placement, but adds pump and leak risks.

Either: Match cooler capability, CPU socket, case airflow and clearance. Larger or more expensive does not automatically mean better cooling.

References: [Intel temperature and thermal protections](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html); [Intel thermal design power](https://www.intel.com/content/www/us/en/support/articles/000055611/processors.html)

### 4.7 CPU Installation and Troubleshooting

#### 1. CPU Socket Types

| LGA — Land Grid Array | PGA — Pin Grid Array |
| --- | --- |
| CPU: flat contact pads | CPU: projecting pins |
| Motherboard: spring contacts | Motherboard: pin holes |
| Examples: Intel desktop; AMD AM5 | Example: AMD AM4 |

LGA and PGA differ in where the vulnerable pins/contacts are located.

ZIF (Zero Insertion Force): Correctly aligned CPU should seat without pushing. A retention lever or load plate secures the processor; normal latch pressure varies by socket.

#### 2. Safe CPU Installation

1. Shut down, disconnect AC power, and follow the manufacturer’s ESD procedures. Use a properly grounded wrist strap or mat.

2. Verify the CPU support list, socket, firmware, and cooler compatibility. Inspect for bent pins, contamination, or damage.

#### 3. Handle the CPU by its edges. Never touch socket contacts, CPU lands, or pins.

4. Open the socket retention mechanism. Match the alignment triangle and keyed notches; gently lower the CPU straight into position.

5. Close the retention plate/lever following the motherboard manual. Keep the protective socket cover for future transport. Never force a misaligned CPU.

6. Remove any cooler protective film; apply thermal paste if needed. Mount the cooler evenly and connect CPU_FAN and pump headers as instructed.

7. Reconnect power. Boot to UEFI/BIOS; confirm CPU detection, temperatures, and fan/pump readings. Verify normal operation in the OS.

Never power on a CPU without an installed, functioning cooling solution.

#### 3. Troubleshooting Example: Bent CPU or Socket Pins

| CompTIA step | Application |
| --- | --- |
| 1. Identify the problem | System does not POST after CPU installation. Gather symptoms, check board indicators, and inspect powered-off hardware. |
| 2. Establish a theory | Visible damaged pins or contacts may prevent electrical connections. Also consider seating, power, RAM, and BIOS compatibility. |
| 3. Test the theory | Do not power on damaged hardware or force it into the socket. Consult vendor guidance, inspect safely, and use compatible known-good components only if the socket is undamaged. |
| 4. Plan and implement | Follow manufacturer guidance; arrange authorized repair or replace damaged CPU/motherboard. Verify compatibility before installation. |
| 5. Verify functionality | Confirm POST, CPU recognition, temperatures, RAM detection and stable operation; apply preventive ESD/handling measures. |
| 6. Document findings | Record symptoms, tests, probable or confirmed cause, actions taken, and the verified outcome. |

Important: Bent pins can be on a PGA CPU or an LGA motherboard. Visible damage does not automatically rule out separate compatibility problems.

Repair caution: Do not attempt pin straightening as the default repair. It can worsen damage or create shorts; follow manufacturer or authorized repair procedures.

References: [Intel LGA installation guidance](https://www.intel.com/content/www/us/en/support/articles/000007101/processors.html); [AMD AM5 example: 9800X3D specs](https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3d.html)

### Module 4 — Acronyms and Key Terms

#### CPU fundamentals and architecture

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| CPU | Central Processing Unit — executes instructions and processes data. |
| CU | Control Unit — directs instruction execution. |
| ALU | Arithmetic Logic Unit — performs arithmetic and logical operations. |
| EDB | External Data Bus — carries data between processor and other components. |
| ISA | Instruction Set Architecture — instructions and behavior software can expect. |
| CISC | Complex Instruction Set Computing — rich instruction set; x86/x64. |
| RISC | Reduced Instruction Set Computing — simpler instruction design; Arm family. |
| Arm (ARM) | Advanced RISC Machine (historical) — RISC architecture family; now branded Arm. |
| x86 / IA-32 | Intel Architecture, 32-bit — 32-bit x86 ISA in this context. |
| x64 / AMD64 | x86-64 — 64-bit extension of x86 introduced by AMD. |
| IPC | Instructions Per Cycle — number of instructions completed per clock cycle. |
| SMT | Simultaneous Multithreading — one physical core exposes multiple logical processors. |
| PAE | Physical Address Extension — allows certain 32-bit systems to address more physical RAM. |
| Hz / MHz / GHz | Hertz / Megahertz / Gigahertz — 1 / million / billion clock cycles per second. |
| b / B | Bit / Byte — one binary value / eight bits. |
| GB / GiB | Gigabyte / Gibibyte — 10⁹ / 2³⁰ bytes; 32 address bits = 4 GiB. |
| EB / EiB | Exabyte / Exbibyte — 10¹⁸ / 2⁶⁰ bytes; 64 address bits = 16 EiB theoretically. |
| Address / data / control bus | Location / contents / commands — distinct signals; bitness is not physical bus width. |
| Register / cache | Fast CPU storage — registers hold immediate values; L1/L2/L3 (Level 1/2/3) caches hold frequently needed data/instructions. |
| Pipeline / core | Overlapping stages / processing unit — pipelining improves throughput; cores execute independent instruction streams. |
| F-D-E-S | Fetch, Decode, Execute, Store — simplified instruction-cycle sequence. |

Reference: [Arm glossary: RISC and ARM](https://www.arm.com/glossary/risc)

### Module 4 — Acronyms and Key Terms (continued)

#### CPU selection, compatibility and model naming

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| BIOS | Basic Input/Output System — legacy firmware that initializes hardware. |
| UEFI | Unified Extensible Firmware Interface — modern firmware interface for startup/configuration. |
| DDR | Double Data Rate — memory transfers on both clock edges; DDR4/DDR5 are distinct generations. |
| RAM | Random Access Memory — working memory; capacity and generation affect compatibility. |
| OS | Operating System — software and drivers must be compatible with CPU architecture. |
| GPU | Graphics Processing Unit — may be integrated or discrete. |
| iGPU | Integrated Graphics Processing Unit — graphics integrated into the processor or package. |
| AMD / APU | Advanced Micro Devices / Accelerated Processing Unit — AMD is a CPU maker; an APU combines CPU and graphics. |
| PSU | Power Supply Unit — size for complete system power needs. |
| IoT | Internet of Things — connected embedded devices; often use efficient processors. |
| Intel K | Unlocked multiplier — allows supported overclocking; not unlimited speed. |
| Intel F / KF | Discrete graphics required — KF also has unlocked multiplier. |
| Intel H / U / T | Mobile / efficiency / desktop suffixes — H = higher mobile performance; U = mobile efficiency; T = power-optimized desktop. |
| AMD X / G / F | Model suffixes — X performance-oriented; G graphics-focused desktop APU; F typically needs discrete GPU. |
| AMD X3D | 3D V-Cache — additional stacked cache; example: Ryzen 7 9800X3D. |
| Zen | AMD microarchitecture family — series number does not equal Zen generation. |
| Socket / chipset | Physical CPU interface / platform controller — exact socket alone does not guarantee support. |
| Base / boost clock | Published reference / higher dynamic frequency — boost depends on available power, temperature and workload. |
| Overclocking | Operation beyond specified clock settings — limited by power, voltage, cooling and stability. |
| Virtualization | Hardware-assisted virtual machines — core/thread count, RAM and supported virtualization matter. |

### Module 4 — Acronyms and Key Terms (continued)

#### Cooling, installation and troubleshooting

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| TDP | Thermal Design Power — cooling-design target in watts; not necessarily maximum electrical draw. |
| IHS | Integrated Heat Spreader — metal lid that spreads heat from die to cooler. |
| TIM | Thermal Interface Material — fills microscopic gaps; commonly thermal paste. |
| AIO | All-in-One — sealed, preassembled liquid cooling loop. |
| CFM | Cubic Feet per Minute — airflow volume per minute. |
| dB / dBA | Decibel / A-weighted decibel — sound level; higher values indicate more noise under comparable conditions. |
| RPM | Revolutions Per Minute — fan or pump rotational speed. |
| ESD | Electrostatic Discharge — static electricity transfer that may damage electronics. |
| AC / W | Alternating Current / Watt — disconnect AC power before handling hardware; W measures power. |
| ZIF | Zero Insertion Force — seat aligned processor without pushing; retention mechanism secures it. |
| POST | Power-On Self-Test — firmware startup checks before loading the OS. |
| LGA | Land Grid Array — flat CPU lands; contacts in socket (Intel desktop, AMD AM5). |
| PGA | Pin Grid Array — pins on CPU; holes in socket (AMD AM4). |
| BGA | Ball Grid Array — solder balls connect package to board; typically not socket-replaceable. |
| Thermal throttling | Protective frequency/power reduction — limits heat when temperature approaches safe thresholds. |
| Heat sink / heat pipe | Heat-dissipation surfaces / heat transfer tube — moves heat toward fins and airflow. |
| Water block / radiator | Heat pickup / heat rejection — block transfers heat into coolant; radiator releases it to air. |
| Pump / reservoir | Coolant circulation / storage — reservoir aids filling and bleeding in custom loops. |
| Phase-change / chiller | Refrigeration-based cooling — specialized methods; may present condensation concerns. |
| Root cause / verification | Underlying fault / proof of resolution — confirm POST, CPU detection, cooler operation and stable OS behavior. |

## Module 5 — RAM

### 5.1 RAM Technologies

#### 1. Types of RAM

RAM (Random Access Memory): Volatile working memory used by active programs and the operating system. Its contents are normally lost when power is removed.

DRAM (Dynamic Random Access Memory): Stores bits in cells that require periodic refresh. Common system RAM is DRAM.

SDRAM (Synchronous DRAM): Coordinates memory operations with a memory interface clock. Older SDR (Single Data Rate) SDRAM transfers data once per clock cycle.

DDR SDRAM (Double Data Rate SDRAM): Transfers data on both clock edges, so the effective transfer rate is twice the memory I/O clock frequency.

#### 2. RAM Generations and Physical Identification

| Technology | Desktop DIMM pins | Key notches | Common rating prefix |
| --- | --- | --- | --- |
| SDR SDRAM | 168 | 2 | PC100 / PC133 |
| DDR (DDR1) | 184 | 1 | DDR / PC |
| DDR2 | 240 | 1 | DDR2 / PC2 |
| DDR3 | 240 | 1 | DDR3 / PC3 |
| DDR4 | 288 | 1 | DDR4 / PC4 |
| DDR5 | 288 | 1 | DDR5 / PC5 |

Standard full-size desktop DIMMs (Dual Inline Memory Modules); laptop SO-DIMMs have different dimensions and pin counts.

Compatibility: Different generations have different notch positions and electrical requirements. DDR2 and DDR3 share the same pin count, as do DDR4 and DDR5, but are not interchangeable.

Prefetch: Newer generations transfer larger groups of data internally to support faster I/O. Typical prefetch lengths: DDR1 = 2n, DDR2 = 4n, DDR3/DDR4 = 8n, DDR5 = 16n. This does not mean each generation is always twice as fast as the previous one.

Modern context: The lecture stops at DDR4; DDR5 is also important for modern PCs. Check the motherboard and CPU memory specifications before choosing modules.

#### 3. Understanding RAM Speed Ratings

| Measurement | Meaning | Example |
| --- | --- | --- |
| MHz | Millions of clock cycles per second | 1,600 MHz I/O clock |
| MT/s | Millions of data transfers per second | DDR4-3200 = 3,200 MT/s |
| PC bandwidth rating | Theoretical bandwidth in MB/s | PC4-25600 = 25,600 MB/s |

Conversion: DDR transfers per second (MT/s) = memory I/O clock (MHz) × 2. This applies to every DDR generation; the internal memory core clock is a separate value.

Bandwidth: For a standard 64-bit data path, 64 bits ÷ 8 = 8 bytes per transfer. Multiply MT/s by 8 to get theoretical MB/s. DDR5 has two 32-bit data subchannels per standard DIMM (64 data bits total).

| DDR rating (MT/s) | Calculation | PC rating (MB/s) |
| --- | --- | --- |
| DDR-400 | 400 × 8 | PC-3200 |
| DDR2-800 | 800 × 8 | PC2-6400 |
| DDR3-1600 | 1,600 × 8 | PC3-12800 |
| DDR4-3200 | 3,200 × 8 | PC4-25600 |
| DDR5-6000 | 6,000 × 8 | PC5-48000 |

Exam reminder: The ×8 rule converts transfers to bytes per second, not bits per second. Memory capacity (GB), transfer rate (MT/s), and bandwidth (MB/s) are different values.

References: [Kingston: MT/s vs. MHz](https://www.kingston.com/en/blog/pc-performance/mts-vs-mhz); [ATP: DRAM generations](https://www.atpinc.com/upload/download/2021/12-21/6aee5788.pdf#page=29); [Kingston DDR5 standard](https://media.kingston.com/kingston/articles/MKF_954-DDR5-Collateral_us.pdf)

### 5.2 RAM Capacity and Memory Channels

#### 1. Understanding RAM Capacity

Capacity: The amount of memory a module can store, usually measured in gigabytes (GB). Capacity and speed are separate specifications: a 16 GB DDR4-3200 module and a 32 GB DDR4-3200 module can have the same data rate.

Density: The storage capacity of an individual DRAM chip, commonly expressed in gigabits (Gb). Module capacity depends on the capacity and organization of its chips. Do not assume a fixed fourfold increase based on physical chip shape.

Bits versus bytes: 8 bits = 1 byte. For example, eight 8 Gb data chips provide 64 Gb = 8 GB of usable data capacity on a simple non-ECC module. Chip counts alone do not identify capacity.

Total installed RAM: Add the capacities of all installed, supported memory modules. Actual usable RAM may be slightly lower because hardware or firmware reserves some memory.

| Module configuration | Total installed capacity |
| --- | --- |
| 2 × 8 GB | 16 GB |
| 4 × 8 GB | 32 GB |
| 2 × 8 GB + 2 × 4 GB | 24 GB |
| 2 × 16 GB + 2 × 4 GB | 40 GB |

Modern context: Capacities are not limited to powers of two: 24 GB and 48 GB DDR5 DIMMs use intermediate-density chips. Always read the module label or specifications.

#### 2. Single-Sided, Double-Sided and Rank

| Term | Meaning |
| --- | --- |
| Single-sided | DRAM chips mounted on one face of the module PCB (Printed Circuit Board). |
| Double-sided | DRAM chips mounted on both faces of the module PCB. |
| Rank (1R, 2R) | Group of DRAM devices selected together; 1R = one rank, 2R = two ranks. |

Important distinction: Sides describe physical chip placement, while ranks describe logical organization. A double-sided DIMM is not necessarily dual-rank, and rank is not the same as a memory channel.

Compatibility: Older boards may have chip-density or rank limitations. Consult the motherboard memory support list rather than relying on chip placement or appearance.

References: [Kingston: Non-binary memory](https://www.kingston.com/en/blog/system-builder/24gbit-memory-faq); [Kingston: Memory glossary](https://www.kingston.com/en/memory/kingston-glossary)

#### 3. Memory Channels and DIMM Slots

Memory channel: An independent communication path between the integrated memory controller (IMC) in the CPU and system RAM. More populated channels allow memory requests to be handled in parallel.

Memory slot: A physical connector for a DIMM. A dual-channel motherboard may have two or four slots; four slots do not mean four channels.

| CHANNEL A | CHANNEL B |  |  |
| --- | --- | --- | --- |
| A1 | A2 | B1 | B2 |
| Empty | 8 GB DIMM | Empty | 8 GB DIMM |

Conceptual four-slot, dual-channel example: two matching 8 GB modules in A2 and B2 provide 16 GB across both channels. Actual board layout and slot priority vary.

| Channel configuration | Typical meaning |
| --- | --- |
| Single channel | One channel populated; one module usually boots if in the correct slot. |
| Dual channel | Two channels populated; common mainstream desktop systems. |
| Triple channel | Three channels; found on certain older platforms. |
| Quad / higher channel | Four or more channels; common on some workstation and server platforms. |

Slot selection: A2 and B2 are commonly recommended with two DIMMs, but follow the exact motherboard manual. Two modules in A1 and A2 occupy the same channel, not separate channels.

Bandwidth: One standard 64-bit DDR4-3200 channel has a theoretical peak of 25.6 GB/s. Two such channels can provide up to 51.2 GB/s together. Real performance depends on workload and memory access patterns.

DDR5 distinction: A standard DDR5 DIMM divides its 64 data bits into two 32-bit subchannels. This is different from the CPU/platform having two physical memory channels.

Boot behavior: Single-channel operation is ordinarily supported on dual-channel consumer PCs. A warning or failure to boot is not guaranteed; incorrect slot selection or incompatible memory can cause problems.

References: [ASUS: Recommended memory slot configuration](https://www.asus.com/uk/support/faq/1049387/); [Kingston: Memory population rules](https://www.kingston.com/en/memory/memory-population-rules)

#### 4. Mixing RAM and Planning Upgrades

Matched kits: Use modules of the same generation and preferably identical capacity, rated transfer rate, timings, and voltage. Kits are validated together; independently purchased kits are not guaranteed to work at advertised speeds.

Mixed speeds: Memory normally operates at a common supported speed and timings, often limited by the slowest module or the memory controller. Do not assume channels run at separate rated speeds.

Mixed capacities: Equal total capacity on each channel allows symmetric dual-channel operation on a compatible platform. Modules on a given channel do not necessarily need identical capacities.

| A1 | A2 | B1 | B2 | Total | Channel A / B |
| --- | --- | --- | --- | --- | --- |
| — | 8 GB | — | 8 GB | 16 GB | 8 / 8 GB |
| 4 GB | 8 GB | 4 GB | 8 GB | 24 GB | 12 / 12 GB |
| 4 GB | 16 GB | 4 GB | 16 GB | 40 GB | 20 / 20 GB |
| — | 16 GB | — | 8 GB | 24 GB | 16 / 8 GB |

Illustrative memory configurations; always confirm supported slot population.

Asymmetric operation: On platforms supporting Intel Flex Memory or a similar feature, 16 GB + 8 GB can provide 16 GB interleaved across both channels, plus 8 GB on the larger channel alone. Behavior depends on the controller.

Four DIMMs vs. two: Four modules on a dual-channel board still use two channels. Populating extra slots increases electrical load and may reduce supported speed.

Real example — Ryzen 7 9800X3D: AMD specifies two DDR5 memory channels, DDR5-5600 with two DIMMs and DDR5-3600 with four DIMMs at its published default limits. Actual supported settings depend on the board, firmware and kit.

#### 5. Upgrade and Verification Checklist

Before buying: Check the motherboard and CPU for DDR generation, DIMM type, maximum total/module capacity, supported ranks, speed and slot population. Review the QVL (Qualified Vendor List), if available.

Capacity example: A two-slot PC with 2 × 4 GB has 8 GB installed. To upgrade to 16 GB while keeping both channels populated, replace both modules with a compatible 2 × 8 GB kit.

Verify: Confirm total capacity and detected slots in BIOS/UEFI and Windows Task Manager → Performance → Memory. Check reported speed and run a memory diagnostic if the system is unstable.

References: [Intel: Flex Memory Technology](https://cdrdv2-public.intel.com/631121/631121_TGL%20Datasheet%20Volume1of2%20rev012_PUBLIC.pdf#page=92); [AMD: Ryzen 7 9800X3D memory specifications](https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3d.html)

### 5.3 RAM Features

#### 1. Parity and ECC Memory

Memory errors: A bit can change unexpectedly due to electrical disturbances, hardware faults, radiation, heat-related instability or unsafe settings. RAM can fail even if it has never been physically mishandled.

Parity: Adds a check bit so the total number of 1s in the protected data is even (even parity) or odd (odd parity). A mismatch reveals an error; simple parity cannot identify or correct the affected bit.

| 8-bit data | Parity bit | Total number of 1s | Result |
| --- | --- | --- | --- |
| 10110010 | 0 | 4 (even) | Pass |
| 10100010 | 0 | 3 (odd) | Error detected |
| 00100010 | 0 | 2 (even) | Pass, but data is wrong |

Even-parity example: a one-bit change is detected; two changes may leave parity unchanged. The original parity bit is retained in each example.

ECC (Error Correction Code): Uses additional check bits generated from the data. The memory controller compares the stored and calculated codes when data is read. ECC is not simply the ability to tolerate two failed chips.

| Feature | Error detection | Correction |
| --- | --- | --- |
| Non-ECC | No ordinary system-memory ECC protection | None through ECC |
| Simple parity | Detects any odd number of flipped bits in the protected word | Cannot correct |
| Typical ECC (SECDED) | Detects single-bit and double-bit errors | Corrects single-bit errors |

SECDED: Single Error Correction, Double Error Detection. Advanced platform-specific ECC schemes can handle some larger errors, but ordinary ECC does not guarantee recovery from whole-chip failures.

Physical identification: The number of DRAM chips is not a reliable ECC test. A conventional DDR3/DDR4 ECC DIMM typically has 64 data bits plus 8 check bits; chip organization varies. A chip may provide 4, 8 or 16 data bits, not necessarily one bit.

Compatibility: ECC functionality requires compatible CPU memory controller, motherboard, firmware and memory type. Common on servers and some workstations; selected desktop platforms also support ECC. Verify whether ECC is enabled.

DDR5 on-die ECC: Corrects certain errors inside each DRAM chip. It is not equivalent to end-to-end system ECC memory, which protects transfers between the memory and controller.

References: [Kingston: ECC memory](https://www.kingston.com/en/blog/servers-and-data-centers/what-is-ecc-memory-ssd-enterprise); [Kingston: Server memory and module width](https://www.kingston.com/en/support/technical/products/server-memory)

#### 2. DIMM and SO-DIMM Form Factors

DIMM (Dual Inline Memory Module): Standard full-size memory module used in desktop computers and many servers.

SO-DIMM (Small Outline Dual Inline Memory Module): Compact module commonly used in laptops, mini PCs and other space-constrained systems. It uses the same underlying DDR generation but a different physical connector.

| RAM generation | Desktop DIMM pins | Typical SO-DIMM pins |
| --- | --- | --- |
| SDR SDRAM | 168 | 144 |
| DDR (DDR1) | 184 | 200 |
| DDR2 | 240 | 200 |
| DDR3 | 240 | 204 |
| DDR4 | 288 | 260 |
| DDR5 | 288 | 262 |

Compatibility: DDR1 and DDR2 SO-DIMMs both commonly have 200 pins, but use different keying/electrical specifications. DDR3, DDR4 and DDR5 are not interchangeable either.

Laptop memory: Some laptops have replaceable SO-DIMMs; others use soldered memory (often LPDDR, Low-Power DDR) or a different module design. Verify whether RAM is upgradeable before buying.

#### 3. Serial Presence Detect (SPD)

SPD (Serial Presence Detect): Nonvolatile configuration storage on compatible memory modules. Firmware reads it during startup to identify the module and select appropriate memory settings. It is separate from the volatile DRAM used for working memory.

| Examples of SPD data | Why a technician cares |
| --- | --- |
| Memory type, module size and rank | Identify an installed DIMM and verify compatibility. |
| Manufacturer and part number | Find the exact module or compatible replacement. |
| Supported speeds, voltage and timings | Determine standard supported settings and optional profiles. |
| Manufacturing date / serial (when provided) | Identify and inventory specific modules. |

Timings and profiles: JEDEC (Joint Electron Device Engineering Council) standard profiles define baseline memory operating settings. Intel XMP (Extreme Memory Profile) and AMD EXPO (Extended Profiles for Overclocking) can provide optional higher-speed configurations; actual stability is platform-dependent.

References: [TE Connectivity: SO-DIMM sockets](https://www.te.com/en/products/connectors/sockets/memory-sockets/so-dimm-sockets.html); [Intel: SPD and XMP](https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html); [AMD: Memory compatibility list](https://www.amd.com/en/products/processors/ryzen-compatible-memory.html)

#### 4. Reading RAM Information with CPU-Z

CPU-Z: A hardware information utility from CPUID. Use it to distinguish module specifications (SPD) from currently operating memory settings (Memory tab).

| CPU-Z tab | Useful information |
| --- | --- |
| Memory | Total installed memory, memory type, channel configuration, active DRAM frequency and active timings. |
| SPD | Per-module capacity, manufacturer, part number, rank and supported timing profiles when available. |

Speed example: A DDR4 module rated DDR4-3200 may show about 1,600 MHz under DRAM Frequency. Double the I/O clock frequency to get 3,200 MT/s. The SPD rating may differ from the active speed.

Timings: CAS latency (CL; Column Address Strobe latency) measures a memory read delay in clock cycles. Timings describe normal operation as well as overclocking. A technician can review them without changing settings.

Empty slots: A blank SPD entry can suggest an empty slot, but it is not conclusive. Firmware restrictions or soldered memory may hide SPD information. Confirm with the motherboard manual or physical inspection if necessary.

#### 5. Practical Memory Inventory (Windows)

Task Manager: Press Ctrl + Shift + Esc → Performance → Memory. Record total capacity, reported speed, slots used and form factor if available.

PowerShell: Run the read-only command below to list firmware-reported physical memory modules. No changes are made to the system.

Get-CimInstance Win32_PhysicalMemory | /     Select-Object DeviceLocator, Manufacturer, PartNumber, /         Capacity, Speed, ConfiguredClockSpeed

Interpretation: Capacity is returned in bytes; dividing by 1GB in PowerShell gives the size in GiB. Speed and ConfiguredClockSpeed are firmware-reported values; compare them to the module specification and CPU-Z.

VM limitation: A virtual machine reports virtualized hardware and may not expose physical DIMM SPD data. Use the physical PC for read-only hardware inventory.

Exam reminder: SPD identifies memory specifications; ECC detects/corrects errors; SO-DIMM describes a physical module form factor. These are distinct features.

References: [CPUID: CPU-Z](https://www.cpuid.com/softwares/cpu-z-html)

### 5.4 Virtual Memory

#### 1. Physical RAM vs. Virtual Memory

Physical RAM: Actual volatile memory installed in a computer. The operating system, running applications, services and file cache share this resource. Windows memory use varies; there is no universal 2 GB baseline.

Virtual memory: A memory-management system that gives each process its own virtual address space. The operating system and CPU memory management unit (MMU) translate virtual addresses to physical RAM locations. This provides isolation and flexible memory allocation.

Important distinction: Modern operating systems use virtual memory routinely, even when plenty of RAM is available and no page file is being used. Virtual memory is not simply extra RAM on a disk.

| Component | Function |
| --- | --- |
| Virtual address space | Addresses that a program uses to access its memory. |
| Physical RAM | Holds the memory pages currently resident in RAM. |
| Page file / swap space | Disk-backed storage that can hold certain memory pages when needed. |

A page is a fixed-size block of memory. A program accesses virtual addresses; the operating system and MMU map them to RAM. If necessary, the OS brings a nonresident page into RAM before access.

#### 2. Paging and the Windows Page File

Paging: Moving or loading pages between RAM and their backing storage. The OS can write less-active modified private pages to a page file to make RAM available for other work. Some pages can instead be reloaded from their original files.

Page file (pagefile.sys): Windows uses this protected system file, typically on C: (or another configured drive), to support committed memory and certain crash dumps. swapfile.sys is a separate Windows system file; it is not the primary page file.

Performance: Storage is much slower than RAM, even with an SSD. Sustained paging can slow applications significantly, especially on a hard disk drive. The CPU cannot use ordinary storage directly as physical RAM.

Linux equivalent: Linux can use a swap partition or swap file for disk-backed paging.

Out-of-memory errors: Can result from exceeding the system commit limit or a process address-space limit. Low RAM alone does not always produce an out-of-memory error; the OS can reclaim cache and page out memory.

References: [Microsoft: Virtual address spaces](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/virtual-address-spaces); [Microsoft: Introduction to the page file](https://learn.microsoft.com/en-us/windows/client-management/introduction-page-file)

#### 3. Committed Memory and Windows Monitoring

Committed memory: Memory the OS has promised to back with RAM or page-file space. The commit limit is approximately usable physical RAM plus the combined page-file capacity (minus system overhead).

| Task Manager field | What it means |
| --- | --- |
| In use (compressed) | Physical RAM currently used by processes, the OS and drivers; compressed memory is included. |
| Available | RAM that can be made available quickly (includes free and standby memory). |
| Committed | Current system commit charge / commit limit, such as 18 GB / 24 GB. |
| Cached | Memory holding cached data. Much of it can be reclaimed when needed. |

Example: With 16 GB of usable RAM and an 8 GB page file, the commit limit may be about 24 GB. A reading of 18/24 GB means 18 GB is committed and about 6 GB of commitment remains. It does not prove exactly 2 GB is stored in the page file.

Task Manager: Ctrl + Shift + Esc > Performance > Memory. Check Available, In use and Committed. Use the Processes tab to identify applications consuming significant memory.

Resource Monitor: Run resmon, then select Memory. Hard Faults/sec measures pages retrieved from storage, which can include ordinary file-backed pages as well as the page file. A hard fault here is not a hardware fault.

Diagnosing memory pressure: Low available RAM, sustained paging activity, slow response and heavy disk activity together suggest memory pressure. Disk activity alone is not proof, and occasional paging is normal.

#### 4. Viewing Page-File Settings

Windows 10/11: Press Win + R, enter sysdm.cpl, then select Advanced > Performance Settings > Advanced > Virtual memory > Change.

Recommended default: Automatically manage paging file size for all drives. Windows can adjust system-managed paging files subject to storage and system limits. Manual configuration is sometimes appropriate for special workloads or crash-dump requirements.

Do not disable the page file just because RAM is available or a PC has an SSD. Review settings without changing them for this exercise.

Exam reminder: RAM is faster than storage. A paging file helps support system commit; it does not increase the amount of physical RAM.

#### 5. Practical Memory Troubleshooting

Command Prompt: List protected system files by entering these commands. The page file may be on a different drive; a missing file on C: alone does not prove paging is disabled.

`dir /a C:\pagefile.sys` and `dir /a C:\swapfile.sys`

PowerShell: Query page-file usage with this read-only command. It does not modify settings or files.

Get-CimInstance Win32_PageFileUsage | /     Select-Object Name, AllocatedBaseSize, CurrentUsage, PeakUsage

| Property | Meaning (reported in MB) |
| --- | --- |
| Name | Page-file path. |
| AllocatedBaseSize | Currently allocated page-file space. |
| CurrentUsage | Currently used page-file space. |
| PeakUsage | Peak page-file usage reported during the current session. |

Practice: Compare PowerShell page-file usage to Task Manager committed and available memory. They measure different things. Record these values for a normal workload; no need to deliberately exhaust RAM.

#### 6. Troubleshooting a Slow Computer

Identify: Ask when the slowdown started and what applications were running. Check memory, CPU and storage usage before deciding what caused the issue.

Establish and test a theory: If available memory is consistently low with paging and poor responsiveness, investigate heavy apps, memory leaks or inadequate RAM. Check remaining disk space and page-file settings.

Resolve: Close unnecessary applications, investigate the abnormal process, correct configuration if needed, or consider adding compatible RAM if the ordinary workload regularly exceeds capacity.

Verify and document: Repeat the original workload, compare responsiveness and memory readings, and record the findings and actions.

VM lab note: Diagnose guest RAM and host RAM separately. Increasing guest memory can create host memory pressure if the host lacks available capacity.

### 5.5 Installing and Upgrading RAM

#### 1. Choosing Compatible Memory

When to upgrade: If normal workloads repeatedly exhaust available RAM, cause sustained paging or require greater capacity, an upgrade may help. More RAM will not automatically make a system faster if the workload already fits in memory.

Capacity guidelines: 8 GB can be adequate for basic work; 16 GB is a common general-purpose starting point; 32 GB or more may benefit heavy multitasking, virtual machines, editing and other demanding workloads. These are examples, not universal requirements.

The 3 Fs (form, fit and function): Check physical module type, connector and keying, and electrical/functional compatibility with the CPU memory controller and motherboard.

| Specification | What to verify |
| --- | --- |
| Form factor and DDR generation | DIMM or SO-DIMM; DDR3, DDR4, DDR5, etc. Not interchangeable. |
| Capacity | Maximum total and per-slot capacity; available slots; soldered RAM. |
| Speed and timings | Supported transfer rates (MT/s), voltage and timing profiles such as CL. |
| Module type | ECC or non-ECC; registered (RDIMM) or unbuffered (UDIMM), as supported. |
| Population rules | Supported channel, rank and slot configurations; consult the manual. |

Compatibility resources: Use the computer or motherboard service manual, CPU specification, and the manufacturer QVL (Qualified Vendor List) where available. A tool such as Crucial Upgrade Selector can suggest supported modules; the QVL is a tested list, not necessarily an exhaustive list.

#### 2. Example: Laptop Memory Specification

Example: Laptop supports two 16 GB DDR4-3200 non-ECC SO-DIMMs with 260 pins and CL22. Choose a compatible 2 x 16 GB kit for 32 GB total. A single 32 GB module is not automatically supported.

DDR4-3200 means 3,200 MT/s, not a 3,200 MHz physical clock. CL22 describes CAS latency of 22 clock cycles. DDR4, capacity, speed, voltage, timings and form factor are separate specifications.

References: [ASUS: Memory selection and installation](https://rog.asus.com/us/support/faq/1047257/)

#### 3. Prepare the System and Install the Modules

Step 1 - Prepare: Obtain compatible RAM, the service manual, the correct screwdriver and proper ESD protection. Keep modules in their antistatic packaging until installation. Use a clean ESD-safe work surface and handle modules by the edges; avoid contacts and chips.

Step 2 - Disconnect power: Shut down fully (not sleep), unplug AC and switch off the desktop PSU if applicable. For laptops, remove a removable battery or follow the manual to disable/disconnect an internal battery. Follow manufacturer instructions for residual-power discharge; pressing the power button after isolation can help. Do not open the power supply.

ESD (Electrostatic Discharge): Use an antistatic wrist strap connected to an appropriate common grounding point, or a correctly grounded ESD mat. Touching bare chassis metal can equalize potential but is not a substitute for continuous ESD protection. Avoid carpet and unnecessary movement.

Step 3 - Access RAM: Remove the desktop side panel or the laptop access panel/base cover as directed by the service manual. Some devices have soldered memory and cannot be upgraded.

| Desktop DIMM | Laptop SO-DIMM |
| --- | --- |
| Open the movable retention latch(es); some slots have only one. | Spread the two side retention clips; the module rises at an angle. |
| Lift the old module straight out by its edges. | Slide the old module out along its insertion angle. |
| Align the offset notch with the slot key. Press evenly until fully seated and the latches engage. | Insert at the angle specified in the manual (often about 30 to 45 degrees); press down until the side clips engage. |

Never force a module or pry it out. If the notch does not align, verify orientation and compatibility before proceeding.

Step 4 - Populate correct slots: Follow the motherboard diagram. For many four-slot desktop boards, two modules go in A2 and B2, and one module in A2. This is not a universal rule; slot 0 is not always the correct first slot.

Step 5 - Reassemble safely: Check seating, latches and any displaced connectors. Restore the battery and panels according to the service manual before reconnecting power and testing. Keep hands clear of powered components.

References: [ASUS: DIMM slot population](https://rog.asus.com/us/support/faq/1049387/); [Dell: Laptop memory replacement and battery isolation](https://www.dell.com/support/contents/en-id/videos/videoplayer/how-to-replace-the-memory-module-on-latitude-5531/6375263489112)

#### 4. Verify the Installation and Troubleshoot

First boot: Verify installed capacity in BIOS/UEFI, then in the operating system. Some systems do not display memory on the boot screen. DDR5 memory training after changes may delay POST; allow the manufacturer-recommended time before declaring a fault.

Windows: Settings > System > About; or Task Manager > Performance > Memory. Verify installed capacity, reported speed and available slots when reported. Run Windows Memory Diagnostic (mdsched.exe) after saving work; it requires a restart. Review MemoryDiagnostics-Results in Event Viewer > Windows Logs > System.

| Symptom | Troubleshooting action |
| --- | --- |
| No power at all | Check AC power, PSU switch, battery connection and power connectors. |
| Power but no POST | Allow memory training if applicable. Read beep/LED codes. Power off, isolate power and reseat RAM. Check the correct slots and compatibility. |
| Incorrect capacity | Compare BIOS and OS readings; check seating, supported capacity, slot rules and hardware-reserved memory. |
| Crashes or memory errors | Return to standard supported memory settings, run diagnostics, test compatible modules individually in the recommended slot, then isolate the slot if needed. |

Known-good test: Reinstall the original compatible memory to establish a baseline. If the original works, test the new modules individually. A failed diagnostic can also indicate a slot, memory controller or configuration problem; do not assume a module is defective immediately.

#### 5. Practical Inventory Commands

Windows PowerShell (read-only): List installed memory modules with capacity and configured speed.

Get-CimInstance Win32_PhysicalMemory | /     Select-Object DeviceLocator, Capacity, ConfiguredClockSpeed

Linux (read-only): free -h shows OS-visible memory; sudo dmidecode -t 17 shows firmware-reported memory devices where supported. Capacity in PowerShell is in bytes; divide by 1GB for GiB.

Verify and document: Record the original and upgraded capacity, slot arrangement, diagnostic results, and whether the original performance problem is resolved.

References: [Dell: DDR5 memory training](https://www.dell.com/support/kbdoc/en-us/000284635/dell-desktops-power-led-flashes-during-a-long-boot-after-changing-the-memory); [Dell: Windows memory diagnostics](https://www.dell.com/support/kbdoc/en-us/000123379/how-to-troubleshoot-blue-screen-or-stop-error-code-on-a-dell-computer)

### Module 5 — Acronyms and Key Terms

#### RAM technologies, units and speed ratings

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| RAM | Random Access Memory — volatile working memory used by the OS and active programs. |
| DRAM | Dynamic Random Access Memory — memory cells require regular refresh. |
| SDRAM | Synchronous Dynamic Random Access Memory — memory operations synchronized to an interface clock. |
| SDR | Single Data Rate — one data transfer per I/O clock cycle. |
| DDR / DDR1–DDR5 | Double Data Rate — two transfers per I/O clock cycle; generations have different electrical and physical specifications. |
| LPDDR | Low-Power Double Data Rate — power-efficient memory often soldered in mobile devices. |
| DIMM | Dual Inline Memory Module — full-size memory module, commonly used in desktops. |
| SO-DIMM | Small Outline Dual Inline Memory Module — compact module, commonly used in laptops. |
| PCB | Printed Circuit Board — board on which module chips are mounted. |
| b / B | Bit / Byte — 8 bits = 1 byte. Lowercase b and uppercase B matter. |
| MB / GB | Megabyte / Gigabyte — decimal units: 1 million / 1 billion bytes. |
| MiB / GiB | Mebibyte / Gibibyte — binary units: 2²⁰ / 2³⁰ bytes. |
| MHz | Megahertz — millions of clock cycles per second. |
| MT/s | Megatransfers per second — millions of transfers per second; DDR I/O MHz × 2. |
| MB/s | Megabytes per second — amount of data transferred per second. |
| PC / PC2–PC5 | Memory bandwidth rating — DDR transfer rate × 8 gives theoretical MB/s on a 64-bit data path. DDR4-3200 = PC4-25600. |
| Prefetch | Internal data grouping — DDR1 2n; DDR2 4n; DDR3/4 8n; DDR5 16n. Supports higher transfer rates. |
| Capacity / density | Storage size / chip capacity — module capacity in GB; individual chip density often in Gb. |
| Bandwidth | Theoretical transfer throughput — not the same as capacity or latency. |
| Key notch | Physical alignment feature — matching pins alone do not guarantee compatibility. |

### Module 5 — Acronyms and Key Terms (continued)

#### Memory organization, channels and features

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| IMC | Integrated Memory Controller — CPU component that controls communication with RAM. |
| Memory channel | Independent memory communication path — not a physical slot or rank. |
| Slot / socket | Physical DIMM connector — four slots can belong to only two channels. |
| Single / dual / triple / quad channel | One / two / three / four channels populated — additional channels may improve bandwidth. |
| Subchannel | Subdivision of a channel data path — standard DDR5 DIMM has two 32-bit data subchannels. |
| 1R / 2R | Single rank / dual rank — one or two groups of DRAM devices selected together within a module. |
| Single- / double-sided | Physical chip placement — not automatically the same as single- or dual-rank. |
| Matched kit | Modules validated together — prefer matching specifications and supported slot placement. |
| Flex Memory | Asymmetric channel operation — on supported controllers, equal portions run dual-channel; remaining capacity runs single-channel. |
| Parity | Error detection with a check bit — detects odd numbers of flipped bits; cannot correct them. |
| ECC | Error Correction Code — uses extra check bits to detect and correct certain memory errors. |
| SECDED | Single Error Correction, Double Error Detection — corrects one-bit errors and detects two-bit errors in a protected word. |
| On-die ECC | Error correction inside a DRAM chip — DDR5 feature; not equivalent to system-level ECC. |
| UDIMM / RDIMM | Unbuffered / Registered DIMM — different electrical designs; confirm platform support. |
| SPD | Serial Presence Detect — module-stored specifications, including supported speed, capacity and timings. |
| JEDEC | Joint Electron Device Engineering Council — industry standards organization; baseline RAM profiles. |
| XMP | Extreme Memory Profile — Intel optional memory performance profiles. |
| EXPO | Extended Profiles for Overclocking — AMD optional memory performance profiles. |
| CL / CAS | CAS latency / Column Address Strobe — read delay in clock cycles; CL22 means 22 cycles. |
| CPU-Z | CPUID hardware information utility — Memory shows active settings; SPD shows module specifications. |

### Module 5 — Acronyms and Key Terms (continued)

#### Virtual memory and performance

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| OS | Operating System — manages memory allocation and applications. |
| MMU | Memory Management Unit — hardware that translates virtual addresses to physical addresses. |
| Physical RAM | Installed volatile memory — holds resident pages used by the system. |
| Virtual memory | Address-space management — always used by modern operating systems, even without paging. |
| Virtual address space | Process-visible addresses — mapped to physical RAM or other backing as needed. |
| Page | Fixed-size block of memory — unit managed and mapped by the operating system. |
| Paging | Page transfers / loading — may move pages to or from storage; occasional paging is normal. |
| pagefile.sys | Windows primary paging file — supports committed memory and some crash dumps. |
| swapfile.sys | Separate Windows system file — not the primary paging file. |
| Swap space | Linux disk-backed paging storage — can be a swap file or partition. |
| SSD / HDD | Solid-State Drive / Hard Disk Drive — nonvolatile storage; both much slower than RAM for ordinary memory access. |
| Commit charge | Current committed memory — memory the OS promises to back with RAM or page-file space. |
| Commit limit | Maximum system commitment — approximately usable RAM + page-file capacity, less overhead. |
| Available memory | RAM readily available for reuse — includes free and standby memory. |
| Cached memory | RAM retaining reusable data — often reclaimable; not necessarily wasted RAM. |
| Hard fault | Page must be retrieved from storage — not necessarily a page-file read or physical hardware fault. |
| Memory pressure | Demand approaching available memory resources — look for sustained paging plus low available RAM and slow response. |
| Memory leak | Unreleased memory allocation — can consume increasing RAM or commitment over time. |
| OOM | Out of Memory — allocation fails; commit or process address-space limit can contribute. |
| VM | Virtual Machine — guest RAM allocation affects available host resources; diagnose separately. |

### Module 5 — Acronyms and Key Terms (continued)

#### Installation, troubleshooting and command-line tools

| Term / acronym | Meaning and quick reminder |
| --- | --- |
| 3 Fs | Form, fit and function — verify module type, connector and electrical/functional compatibility. |
| QVL | Qualified Vendor List — manufacturer-tested memory configurations; not necessarily exhaustive. |
| ESD | Electrostatic Discharge — static transfer can damage electronics; use proper ESD protection. |
| AC / PSU | Alternating Current / Power Supply Unit — disconnect desktop power and isolate laptop battery before service. |
| BIOS / UEFI | Basic Input/Output System / Unified Extensible Firmware Interface — firmware initializes hardware and reports installed RAM. |
| POST | Power-On Self-Test — startup checks before the operating system loads. |
| LED | Light-Emitting Diode — diagnostic lights may communicate POST errors. |
| Memory training | Firmware calibration of memory settings — can delay first POST after replacing RAM, especially DDR5. |
| Reseat | Remove and reinstall a component — with power isolated; confirm alignment and latch engagement. |
| Known-good test | Test using a verified working component — helps isolate a module, slot or other fault. |
| CIM / WMI | Common Information Model / Windows Management Instrumentation — Windows management information used for hardware inventory. |
| Get-CimInstance | PowerShell CIM query cmdlet — Win32_PhysicalMemory inventories RAM; Win32_PageFileUsage checks page files. |
| Task Manager | Windows performance monitor — Performance > Memory shows capacity, usage and commitment. |
| resmon | Windows Resource Monitor — Memory tab shows hard faults and memory usage. |
| sysdm.cpl | Windows System Properties — Advanced performance settings include page-file configuration. |
| mdsched.exe | Windows Memory Diagnostic — restarts and tests memory; check Event Viewer for results. |
| free -h | Linux memory summary — shows OS-visible RAM and swap in readable units. |
| dmidecode -t 17 | Linux firmware memory-device inventory — usually requires sudo; hardware reporting may be limited in a VM. |
