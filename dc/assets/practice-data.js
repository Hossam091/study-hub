/* Data Communication practice - question data.
   Sheets 1-8 (Section Sheets, instructor Ahmed El-khatib) and the four CBS208 final exam models.
   No answer key ships with the papers; every answer and worked solution here was derived from the course material. */
window.DC_DOCS = window.DC_DOCS || [];

window.DC_DOCS.push({
  id: "sheet-1", tab: "ورقة 1", title: "Section Sheet 1", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s1-m1", q:"Data communications are the exchange of data between two devices via some form of ------------.", o:["Protocol","Transmission medium","Topology","Standard"], a:1,
     why:"Two devices exchange data over a <b>transmission medium</b> (a wire, cable or air). A protocol is the set of rules they agree on, not the path the data travels."},
    {id:"s1-m2", q:"Which of the following is NOT one of the five components of a communication system?", o:["Sender","Medium","Topology","Protocol"], a:2,
     why:"The five components are sender, receiver, message, medium and protocol. <b>Topology</b> describes how a network is laid out, not a component of one exchange."},
    {id:"s1-m3", q:"The variation in the packet arrival time is called ------------.", o:["Jitter","Delay","Throughput","Attenuation"], a:0,
     why:"<b>Jitter</b> is the variation in arrival time between packets. Delay is how long a packet takes; throughput is how much data gets through; attenuation is loss of energy."},
    {id:"s1-m4", q:"Which data flow mode allows two stations to exchange data in both directions, but not at the same time?", o:["Simplex","Half-duplex","Full-duplex","Multipoint"], a:1,
     why:"<b>Half-duplex</b>: both directions, one at a time (a walkie-talkie). Full-duplex is both at once; simplex is one direction only."},
    {id:"s1-m5", q:"In a fully connected mesh topology of n devices, the number of links required is ------------.", o:["n","2n","n(n-1)/2","n(n-1)"], a:2,
     why:"Every pair of devices gets its own link, so the count is n(n-1)/2. For 12 devices that is 66 links; n(n-1) would count each link twice."},
    {id:"s1-m6", q:"Which topology requires a central controller or hub and is considered a single point of failure?", o:["Mesh","Star","Bus","Ring"], a:1,
     why:"In a <b>star</b> every device has a dedicated link to a central hub. If the hub fails, the whole network is down, so it is the single point of failure."},
    {id:"s1-m7", q:"A network that connects a number of devices within a single building is called a ------------.", o:["LAN","MAN","WAN","Internetwork"], a:0,
     why:"A <b>LAN</b> (local area network) covers one building or campus. A MAN spans a city and a WAN spans countries."},
    {id:"s1-m8", q:"Which of the following is NOT one of the network evaluation criteria?", o:["Performance","Reliability","Security","Portability"], a:3,
     why:"The criteria are performance, reliability and security. <b>Portability</b> is a property of software, not a way of judging a network."},
    {id:"s1-m9", q:"The OSI model consists of ------------ layers, while the TCP/IP model consists of ------------ layers.", o:["7, 5","5, 7","7, 4","6, 5"], a:0,
     why:"OSI has <b>7</b> layers and TCP/IP has <b>5</b> (physical, data link, network, transport, application)."},
    {id:"s1-m10", q:"Standards that have been adopted through widespread use without a formal approval process are called ------------ standards.", o:["De jure","De facto","Primary","Secondary"], a:1,
     why:"<b>De facto</b> standards win by being used everywhere (Windows, early Ethernet). De jure standards are passed by an official standards body."}
  ],
  tf: [
    {id:"s1-t1", q:"Information is data that has been organized and put into context.", a:true,
     why:"True. Data is the raw form; once it is organised and given context it becomes information the receiver can act on."},
    {id:"s1-t2", q:"A protocol defines what is communicated, how it is communicated, and when it is communicated.", a:true,
     why:"True. That is the textbook definition: syntax (what/structure), semantics (meaning of each part) and timing (when and how fast)."},
    {id:"s1-t3", q:"The key elements of a protocol are syntax, semantics, and topology.", a:false,
     why:"False. The three elements are syntax, semantics and <b>timing</b>. Topology is not one of them."},
    {id:"s1-t4", q:"In a bus topology, a break in the backbone cable stops all transmissions.", a:true,
     why:"True. Every device taps the same backbone, so a break cuts the network into two dead halves. That is the main weakness of the bus."},
    {id:"s1-t5", q:"For communication to occur, two devices must be connected to the same link at the same time.", a:false,
     why:"False. In a switched network devices are not on the same link: packets are stored and forwarded through intermediate nodes, so the two ends need never be connected at the same moment."},
    {id:"s1-t6", q:"A fully connected mesh topology of n devices requires 2n links.", a:false,
     why:"False. It requires n(n-1)/2 links and n-1 ports per device. 2n is far too few once n is more than 3."},
    {id:"s1-t7", q:"In a ring topology, each device is connected to exactly two neighbouring devices.", a:true,
     why:"True. Each device has exactly two neighbours, which is what forms the closed loop. A break can disable the ring unless it has a bypass."},
    {id:"s1-t8", q:"De jure standards are standards that are established by law.", a:true,
     why:"True. De jure means \"by law\": they are legislated by an officially recognised body such as ISO or IEEE, unlike de facto standards."},
    {id:"s1-t9", q:"Jitter is one of the criteria used to evaluate the reliability of a network.", a:false,
     why:"False. Jitter is a <b>performance</b> measure (variation in packet delay). Reliability covers frequency of failure, recovery time and robustness."},
    {id:"s1-t10", q:"The Internet is an example of an internetwork.", a:true,
     why:"True. An internetwork is a network of networks, and the Internet is the largest one: many separate networks joined by routers."}
  ],
  essay: [
    {q:"A network of 12 devices is to be implemented using a fully connected mesh topology. Calculate the number of links required and the number of I/O ports required by each device, then state two advantages and two disadvantages of this topology.",
     steps:[
       "Links = n(n-1)/2 with n = 12 → 12 × 11 / 2 = 66 links.",
       "Each device must reach the other 11 devices, so each device needs n-1 = <b>11 I/O ports</b>.",
       "Advantages: every pair has a dedicated link, so no traffic is shared and faults are easy to isolate; one broken link does not disturb the rest of the network, and the link is private to its two devices.",
       "Disadvantages: 66 cables and 11 ports per device make cabling and installation expensive and bulky; adding one device means running 12 new cables and buying a port for every device."
     ],
     ans:"66 links, 11 ports per device."},
    {q:"Compare the three data flow modes (simplex, half-duplex, and full-duplex) and give one example of each mode.",
     steps:[
       "<b>Simplex</b>: data travels in one direction only, one station always sends and the other always receives. Example: a keyboard sending keystrokes to a computer, or a TV broadcast.",
       "<b>Half-duplex</b>: both stations can send and receive, but not at the same time, so the whole capacity of the link is used by whoever is transmitting. Example: a walkie-talkie, or a CB radio.",
       "<b>Full-duplex</b>: both stations send and receive at the same time, either on two separate channels or by dividing the capacity of one link. Example: a telephone call."
     ],
     ans:"Simplex = one way (keyboard). Half-duplex = both ways, one at a time (walkie-talkie). Full-duplex = both ways at once (telephone)."},
    {q:"Explain the difference between de facto and de jure standards, and explain why standards are necessary in data communications.",
     steps:[
       "<b>De facto</b> standards are not approved by any official body: they become standards because they are used so widely that everyone has to follow them. Examples: the Microsoft Windows platform, or early Ethernet before it was formalised.",
       "<b>De jure</b> standards are legislated by an officially recognised standards body such as ISO, IEEE or ANSI, for example the IEEE 802.11 wireless standard.",
       "Standards are necessary because they let equipment from different manufacturers work together on the same network, they keep the market open and competitive instead of locking a customer to one vendor, and they guarantee a minimum level of quality and compatibility so a network can grow and be repaired with parts from any vendor."
     ],
     ans:"De facto = by widespread use; de jure = by an official standards body. Standards give interoperability, an open competitive market and a guaranteed level of quality."}
  ]
});

window.DC_DOCS.push({
  id: "sheet-2", tab: "ورقة 2", title: "Section Sheet 2", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s2-m1", q:"Which of the following is NOT one of the services provided by the physical layer?", o:["Bit-signal transformation","Bit-rate control","Routing","Multiplexing"], a:2,
     why:"<b>Routing</b> belongs to the network layer. The physical layer transforms bits into signals, controls the bit rate, synchronises the bits and multiplexes channels."},
    {id:"s2-m2", q:"The physical layer is responsible for ------------ delivery of data.", o:["Hop-to-hop","Process-to-process","Application-to-application","Port-to-port"], a:0,
     why:"The physical layer carries bits from one node to the next, so its delivery is <b>hop-to-hop</b>. End-to-end delivery is the job of higher layers."},
    {id:"s2-m3", q:"The power we use at home has a frequency of 50 Hz. Its period is ------------.", o:["0.2 s","0.02 s","20 s","0.5 s"], a:1,
     why:"T = 1/f = 1/50 = <b>0.02 s</b> = 20 ms."},
    {id:"s2-m4", q:"A period of 100 ms expressed in microseconds is ------------.", o:["1,000 µs","10,000 µs","1,000,000 µs","100,000 µs"], a:3,
     why:"1 ms = 1,000 µs, so 100 ms = <b>100,000 µs</b>."},
    {id:"s2-m5", q:"The period of a signal is 100 ms. Its frequency in kilohertz is ------------.", o:["0.1 kHz","0.01 kHz","10 kHz","100 kHz"], a:1,
     why:"f = 1/T = 1/0.1 s = 10 Hz = <b>0.01 kHz</b>. Dividing by 1,000 turns hertz into kilohertz."},
    {id:"s2-m6", q:"A sine wave is offset 1/6 cycle with respect to time 0. Its phase in degrees is ------------.", o:["30","45","60","90"], a:2,
     why:"One full cycle is 360°, so 1/6 cycle = 360/6 = <b>60°</b>."},
    {id:"s2-m7", q:"If a signal does not change at all, its frequency is ------------.", o:["Zero","Infinite","1 Hz","Undefined"], a:0,
     why:"Frequency counts changes per second. A signal that never changes makes no changes, so its frequency is <b>zero</b> (a DC signal)."},
    {id:"s2-m8", q:"The bandwidth of a composite signal is ------------.", o:["The sum of all its frequencies","The average of its frequencies","The product of its frequencies","Highest frequency minus the lowest"], a:3,
     why:"Bandwidth is the width of the range the signal occupies: <b>highest frequency minus lowest frequency</b>."},
    {id:"s2-m9", q:"A digital signal has 16 levels. The number of bits needed per level is ------------.", o:["2","4","3","8"], a:1,
     why:"bits per level = log2 L = log2 16 = <b>4</b>."},
    {id:"s2-m10", q:"A digital signal has a bit rate of 2000 bps. Its bit interval is ------------.", o:["0.5 ms","0.2 ms","2 ms","500 ms"], a:0,
     why:"Bit interval = 1/bit rate = 1/2000 = 0.0005 s = <b>0.5 ms</b> = 500 µs."}
  ],
  tf: [
    {id:"s2-t1", q:"Signals, whether analog or digital, can be either periodic or aperiodic.", a:true,
     why:"True. Periodicity is a property of the shape, not of analog versus digital: each kind can repeat (periodic) or not (aperiodic)."},
    {id:"s2-t2", q:"If a signal changes instantaneously, its frequency is zero.", a:false,
     why:"False. An instantaneous change means the signal completes a cycle in no time at all, so its frequency is <b>infinite</b>, not zero."},
    {id:"s2-t3", q:"The wavelength equals the propagation speed multiplied by the period.", a:true,
     why:"True. λ = v × T = v/f: the wave travels one wavelength in one period."},
    {id:"s2-t4", q:"The bit length of a digital signal equals the propagation speed multiplied by the bit interval.", a:true,
     why:"True. Bit length is how far one bit extends along the medium: distance = speed × time."},
    {id:"s2-t5", q:"Digital signals are mostly periodic.", a:false,
     why:"False. Digital signals are mostly <b>aperiodic</b>: the pattern of bits rarely repeats, so there is no period."},
    {id:"s2-t6", q:"The decomposition of a periodic composite signal gives a series of sine waves with discrete frequencies.", a:true,
     why:"True. Fourier analysis of a periodic signal gives harmonics at discrete frequencies (f, 3f, 5f ... for a square wave). An aperiodic signal gives a continuous spectrum instead."},
    {id:"s2-t7", q:"Baseband transmission requires a bandpass channel.", a:false,
     why:"False. Baseband transmission sends the signal as it is and needs a <b>low-pass</b> channel, one that starts at 0 Hz. A bandpass channel is used for broadband (modulated) transmission."},
    {id:"s2-t8", q:"A signal whose spectrum lies between 1000 and 2000 Hz can pass faithfully through a medium that passes frequencies from 3000 to 4000 Hz.", a:false,
     why:"False. The medium's range (3000-4000 Hz) does not overlap the signal's range (1000-2000 Hz) at all, so the signal cannot pass."},
    {id:"s2-t9", q:"The number of bits carried by each signal level equals log2 L, where L is the number of levels.", a:true,
     why:"True. With L levels each level can encode log2 L bits: 4 levels = 2 bits, 8 levels = 3 bits."},
    {id:"s2-t10", q:"Frequency is the rate of change of a signal with respect to time.", a:true,
     why:"True. Frequency is how fast the signal changes: the number of cycles (changes) per second."}
  ],
  essay: [
    {q:"A sine wave is mathematically represented as s(t) = 12 sin(20πt + 30°). Find its amplitude, frequency, period, and phase, then find its wavelength if the propagation speed is 3 x 10^8 m/s.",
     steps:[
       "Compare with the general form s(t) = A sin(2πft + φ). The amplitude is the factor in front: A = <b>12 V</b>.",
       "2πf = 20π, so f = 20π / 2π = <b>10 Hz</b>.",
       "T = 1/f = 1/10 = <b>0.1 s = 100 ms</b>.",
       "The phase is the constant term: φ = <b>30°</b>.",
       "Wavelength λ = v × T = 3 × 10^8 × 0.1 = <b>3 × 10^7 m</b> = 30,000 km."
     ],
     ans:"A = 12 V, f = 10 Hz, T = 100 ms, φ = 30°, λ = 3 × 10^7 m (30,000 km)."},
    {q:"A periodic signal is decomposed into five sine waves with frequencies of 100, 300, 500, 700, and 900 Hz. What is the bandwidth of this signal? If another periodic signal has a bandwidth of 20 Hz and a highest frequency of 60 Hz, what is its lowest frequency?",
     steps:[
       "Bandwidth = highest frequency − lowest frequency = 900 − 100 = <b>800 Hz</b>.",
       "For the second signal: bandwidth = highest − lowest, so 20 = 60 − lowest.",
       "lowest = 60 − 20 = <b>40 Hz</b>."
     ],
     ans:"First signal: 800 Hz. Second signal: lowest frequency 40 Hz."},
    {q:"A digital signal has a bit rate of 2000 bps and a propagation speed of 3 x 10^8 m/s. Find the bit interval and the bit length. If the same signal uses 8 levels, how many bits are carried per level?",
     steps:[
       "Bit interval = 1 / bit rate = 1/2000 = 0.0005 s = <b>0.5 ms</b> = 500 µs.",
       "Bit length = propagation speed × bit interval = 3 × 10^8 × 0.0005 = <b>1.5 × 10^5 m</b> = 150 km.",
       "Bits per level = log2 L = log2 8 = <b>3 bits</b>."
     ],
     ans:"Bit interval 0.5 ms, bit length 150 km, 3 bits per level."}
  ]
});

window.DC_DOCS.push({
  id: "sheet-3", tab: "ورقة 3", title: "Section Sheet 3", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s3-m1", q:"Baseband transmission requires ------------ channel.", o:["A bandpass","A low-pass wide-bandwidth","A high-pass","An optical"], a:1,
     why:"A baseband signal starts at 0 Hz and keeps its low frequencies, so it needs a <b>low-pass</b> channel that is wide enough to carry the whole band."},
    {id:"s3-m2", q:"The minimum bandwidth required to send a bit rate N by baseband transmission is ------------.", o:["2N","N","4N","N/2"], a:3,
     why:"For baseband transmission the minimum bandwidth is <b>N/2</b>: 1 Mbps needs 500 kHz."},
    {id:"s3-m3", q:"We have a low-pass channel with a bandwidth of 100 kHz. The maximum bit rate of this channel is ------------.", o:["200 kbps","50 kbps","100 kbps","400 kbps"], a:0,
     why:"Bit rate = 2 × bandwidth = 2 × 100 kHz = <b>200 kbps</b>."},
    {id:"s3-m4", q:"Adding more harmonics of the frequencies to a baseband signal is done to ------------.", o:["Reduce the required bandwidth","Remove the DC component","Make the analog signal look more like the digital signal","Increase the attenuation"], a:2,
     why:"Each added harmonic sharpens the edges, so the composite analog signal reproduces the original digital shape more closely. It costs more bandwidth, it does not save it."},
    {id:"s3-m5", q:"A signal travels through a medium and its power is reduced to one-half. The attenuation is ------------.", o:["+3 dB","-3 dB","-2 dB","-0.5 dB"], a:1,
     why:"10 log10(1/2) = -3 dB. Halving the power is a loss of 3 dB, so the answer carries a minus sign."},
    {id:"s3-m6", q:"Which transmission impairment is caused by the different propagation speeds of each frequency that makes up the signal?", o:["Distortion","Attenuation","Crosstalk","Impulse noise"], a:0,
     why:"<b>Distortion</b>: each frequency travels at a slightly different speed, arrives at a different time and therefore with a different phase, so the shape of the composite signal changes."},
    {id:"s3-m7", q:"Induced noise comes from ------------.", o:["The random motion of electrons in a wire","Power lines and lightning","One wire acting on another wire","Motors and appliances"], a:3,
     why:"<b>Induced noise</b> comes from devices such as motors and appliances. Random electron motion is thermal noise, a wire acting on another is crosstalk, and power lines or lightning cause impulse noise."},
    {id:"s3-m8", q:"The power of a signal is 10 mW and the power of the noise is 1 µW. The value of SNRdB is ------------.", o:["10 dB","20 dB","40 dB","30 dB"], a:2,
     why:"SNR = 10 mW / 1 µW = 10,000. SNRdB = 10 log10(10,000) = <b>40 dB</b>."},
    {id:"s3-m9", q:"A noiseless channel has a bandwidth of 3000 Hz and uses four signal levels. Its maximum bit rate is ------------.", o:["3000 bps","12000 bps","6000 bps","24000 bps"], a:1,
     why:"Nyquist: bit rate = 2 × B × log2 L = 2 × 3000 × 2 = <b>12,000 bps</b>."},
    {id:"s3-m10", q:"A telephone line has a bandwidth of 3000 Hz and a signal-to-noise ratio of 3162. Its channel capacity is ------------.", o:["About 34.86 kbps","About 3 kbps","About 300 kbps","About 3162 bps"], a:0,
     why:"Shannon: C = B log2(1 + SNR) = 3000 × log2(3163) ≈ 3000 × 11.63 ≈ <b>34.86 kbps</b>."}
  ],
  tf: [
    {id:"s3-t1", q:"Broadband transmission converts the digital signal to an analog signal before transmission.", a:true,
     why:"True. Broadband transmission modulates the digital signal onto a carrier so it can travel over a bandpass channel, which is why it needs modulation."},
    {id:"s3-t2", q:"A higher-frequency signal requires a larger antenna size.", a:false,
     why:"False. The higher the frequency the <b>smaller</b> the wavelength and the smaller the antenna needed: antenna size is proportional to wavelength."},
    {id:"s3-t3", q:"In baseband transmission, the entire bandwidth of the medium is used as one single channel.", a:true,
     why:"True. Baseband uses the whole medium for one signal, which is why only one transmission can use the link at a time."},
    {id:"s3-t4", q:"Distortion means that the signal changes its form or shape because of a difference in phase.", a:true,
     why:"True. Frequencies of a composite signal travel at different speeds, arrive with different delays and so different phases, and the shape of the signal changes."},
    {id:"s3-t5", q:"Crosstalk is the effect of one wire on another wire.", a:true,
     why:"True. A changing signal in one wire induces a signal in a nearby wire, which is why twisted-pair cables are twisted."},
    {id:"s3-t6", q:"A high SNR means that the signal is more corrupted by noise.", a:false,
     why:"False. SNR is signal power divided by noise power, so a <b>high</b> SNR means the signal is much stronger than the noise, in other words less corrupted."},
    {id:"s3-t7", q:"The Shannon capacity gives the upper limit of the data rate, while the Nyquist formula tells us how many signal levels we need.", a:true,
     why:"True. Shannon gives the maximum capacity a noisy channel allows; Nyquist then tells us how many levels are needed to reach a given rate on that channel."},
    {id:"s3-t8", q:"Decibel numbers cannot be added or subtracted when several points are cascaded.", a:false,
     why:"False. Decibels are logarithmic, so the total gain or loss of cascaded points is simply the <b>sum</b> of the individual decibel values."},
    {id:"s3-t9", q:"In practice, we can increase the number of signal levels indefinitely to obtain any bit rate we want.", a:false,
     why:"False. More levels need a higher SNR to tell them apart and more bandwidth; noise puts a hard limit on how many levels a receiver can resolve."},
    {id:"s3-t10", q:"Thermal noise is the random motion of electrons in a wire, which creates an extra signal not originally sent by the transmitter.", a:true,
     why:"True. That is the textbook definition of thermal (white) noise; it is present in every conductor above absolute zero."}
  ],
  essay: [
    {q:"What is the minimum bandwidth of a low-pass channel if we need to send 1 Mbps by using baseband transmission? What will be the required bandwidth if the signal is approximated by its first, third, and fifth harmonics?",
     steps:[
       "For baseband transmission the minimum bandwidth is N/2, so for N = 1 Mbps: 1,000,000 / 2 = <b>500 kHz</b>.",
       "Sending only the first, third and fifth harmonics keeps the highest harmonic at 3 × 500 kHz = <b>1.5 MHz</b>, because the third harmonic of the baseband frequency already sits at three times the fundamental.",
       "So approximating the signal with those three harmonics needs about 1.5 MHz, three times the minimum. That is the trade-off: fewer harmonics cost less bandwidth but blur the pulses more."
     ],
     ans:"Minimum bandwidth 500 kHz; with the first, third and fifth harmonics about 1.5 MHz."},
    {q:"A signal has passed through 4 cascaded points (P1, P2, P3, P4). The decibel numbers are +2 dB from P1 to P2, -3 dB from P2 to P3, and +3 dB from P3 to P4. What is the total decibel value? Is it a gain or a loss? If the signal power at P1 is 2 mW, what is the signal power at P4?",
     steps:[
       "Total = +2 - 3 + 3 = <b>+2 dB</b>. Decibel values of cascaded points are added.",
       "The total is positive, so overall it is a <b>gain</b> of 2 dB.",
       "P4 = P1 × 10^(dB/10) = 2 mW × 10^(0.2) = 2 × 1.585 = <b>3.17 mW</b>."
     ],
     ans:"+2 dB, a gain; P4 = 3.17 mW."},
    {q:"We have a channel with a 1-MHz bandwidth and a signal-to-noise ratio of 63. What is the maximum channel capacity? What is the number of signal levels required if we use two-thirds of that capacity?",
     steps:[
       "Shannon: C = B log2(1 + SNR) = 10^6 × log2(64) = 10^6 × 6 = <b>6 Mbps</b>.",
       "Two-thirds of the capacity: (2/3) × 6 Mbps = <b>4 Mbps</b>.",
       "Nyquist: bit rate = 2 × B × log2 L, so 4 × 10^6 = 2 × 10^6 × log2 L.",
       "log2 L = 2, so L = <b>4 levels</b>."
     ],
     ans:"C = 6 Mbps; to use two-thirds of it (4 Mbps) you need 4 signal levels."}
  ]
});

window.DC_DOCS.push({
  id: "sheet-4", tab: "ورقة 4", title: "Section Sheet 4", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s4-m1", q:"The process of converting digital data to digital signals is called ------------.", o:["Modulation","Quantization","Line coding","Sampling"], a:2,
     why:"<b>Line coding</b> turns a stream of bits into a digital signal. Modulation converts to analog; sampling and quantization go the other way, from analog to digital."},
    {id:"s4-m2", q:"A signal has four data levels with a pulse duration of 1 ms. The pulse rate (baud rate) of the signal is ------------.", o:["1000 baud","250 baud","500 baud","4000 baud"], a:0,
     why:"Pulse rate = 1 / pulse duration = 1 / 1 ms = <b>1000 baud</b>. The number of levels does not change the baud rate."},
    {id:"s4-m3", q:"One data element is encoded as two signal elements. If the bit rate is 100 kbps, the baud rate is ------------.", o:["50 kbaud","100 kbaud","400 kbaud","200 kbaud"], a:3,
     why:"r = 1/2 data element per signal element, and S = B / r = 100 k / (1/2) = <b>200 kbaud</b>. Two signal elements per bit means twice as many signal elements per second."},
    {id:"s4-m4", q:"The DC component of a signal is the component at ------------.", o:["The highest frequency","0 Hz","The middle frequency","The sampling frequency"], a:1,
     why:"The DC component is the constant part of the signal, i.e. the component at <b>0 Hz</b>. A line code that has one shifts the baseline and confuses the receiver."},
    {id:"s4-m5", q:"Which property of a line code allows the receiver to determine the bit boundaries from the signal itself?", o:["Self-synchronization","DC balance","Baseline wandering","Noise immunity"], a:0,
     why:"<b>Self-synchronization</b>: the signal carries its own timing, through regular transitions, so the receiver can recover the bit boundaries without a separate clock line."},
    {id:"s4-m6", q:"In unipolar NRZ with positive logic, the bit 0 is represented by ------------.", o:["A positive voltage","A negative voltage","Zero voltage","An alternating voltage"], a:2,
     why:"Unipolar uses one polarity: bit 1 is a positive voltage and bit 0 is <b>zero voltage</b>."},
    {id:"s4-m7", q:"In NRZ-I line coding, the bit 1 is represented by ------------.", o:["No transition at the beginning of the bit","A transition at the beginning of the bit","A transition in the middle of the bit","Zero voltage"], a:1,
     why:"NRZ-I inverts on ones: bit 1 causes a <b>transition at the start</b> of the bit interval and bit 0 causes no transition."},
    {id:"s4-m8", q:"Which line coding scheme always has a transition in the middle of the bit interval?", o:["NRZ-L","NRZ-I","AMI","RZ"], a:3,
     why:"<b>RZ</b> (return to zero) always goes back to zero in the middle of the bit, which is what gives it its name and its built-in synchronisation."},
    {id:"s4-m9", q:"Manchester line coding is used in ------------ based local area networks.", o:["Token ring","Ethernet","PCM telephony","Cable television"], a:1,
     why:"Manchester is the line code of classic <b>Ethernet</b> LANs. Differential Manchester is the one used in token ring."},
    {id:"s4-m10", q:"In bipolar AMI, the bit 0 is encoded as ------------.", o:["Zero voltage","An alternating positive and negative voltage","A positive voltage","A transition in the middle of the bit"], a:0,
     why:"In AMI, bit 0 is <b>zero voltage</b>; bit 1 alternates between positive and negative voltage."}
  ],
  tf: [
    {id:"s4-t1", q:"Line coding is the process of converting digital data into digital signals.", a:true,
     why:"True. That is exactly what line coding does: it maps a sequence of bits onto voltage or current levels."},
    {id:"s4-t2", q:"Bipolar encoding uses three signal levels.", a:true,
     why:"True. Bipolar schemes use positive, zero and negative levels, which is why AMI can have no DC component."},
    {id:"s4-t3", q:"Manchester coding combines the logic of RZ and NRZ-I.", a:false,
     why:"False. Manchester combines the mid-bit transition of <b>RZ</b> with the inversion logic of <b>NRZ-L</b>, not NRZ-I. Differential Manchester is the one built on NRZ-I."},
    {id:"s4-t4", q:"Unipolar encoding is normally not used in data communications.", a:true,
     why:"True. It leaves a DC component and has no way to synchronise, so it is used in practice only for simple short links."},
    {id:"s4-t5", q:"A self-synchronizing signal includes timing information in the data being transmitted.", a:true,
     why:"True. The transitions in the signal itself give the receiver the timing, so no separate clock line is needed."},
    {id:"s4-t6", q:"Baseline wandering is caused by long runs of the same signal amplitude.", a:true,
     why:"True. A long run of identical levels makes the receiver's average drift, so it may misread the levels."},
    {id:"s4-t7", q:"Bipolar AMI has no DC component.", a:true,
     why:"True. Ones alternate in polarity and zeros sit at zero, so the positive and negative areas cancel and the average is zero."},
    {id:"s4-t8", q:"Differential Manchester coding is used in Ethernet local area networks.", a:false,
     why:"False. Differential Manchester is used in <b>token ring</b> LANs; Ethernet uses Manchester."},
    {id:"s4-t9", q:"In NRZ-L with positive logic, the bit 0 is represented by a positive voltage.", a:false,
     why:"False. In NRZ-L with positive logic, bit 0 is the <b>negative</b> voltage and bit 1 is positive."},
    {id:"s4-t10", q:"The baud rate is always equal to the bit rate, whatever the line coding scheme.", a:false,
     why:"False. The two are equal only when one signal element carries one bit (r = 1). Manchester has r = 1/2 so its baud rate is twice the bit rate, and 2B1Q has r = 2 so its baud rate is half."}
  ],
  essay: [
    {q:"A digital signal is transmitted with a bit rate of 200 Mbps. What is the baud rate if Manchester line coding is used, and what is it if bipolar AMI is used? Justify the value of r in each case.",
     steps:[
       "The relation is S = B / r, where r is the number of data elements carried by one signal element.",
       "<b>Manchester</b>: every bit is sent as two signal elements (the transition in the middle splits the bit in half), so r = 1/2 and S = 200 Mbps / 0.5 = <b>400 Mbaud</b>.",
       "<b>Bipolar AMI</b>: one signal element carries one bit, so r = 1 and S = 200 Mbps / 1 = <b>200 Mbaud</b>."
     ],
     ans:"Manchester: 400 Mbaud. Bipolar AMI: 200 Mbaud."},
    {q:"Draw the polar NRZ-L encoding of the data stream 10110010, assuming positive logic, and state the voltage level used for each bit.",
     steps:[
       "Polar NRZ-L with positive logic: bit 1 = positive voltage, bit 0 = negative voltage, and the level is held for the whole bit interval (no return to zero).",
       "Stream 10110010, bit by bit: 1 = +, 0 = −, 1 = +, 1 = +, 0 = −, 0 = −, 1 = +, 0 = −.",
       "The signal is drawn below with the bit boundaries marked. Every bit occupies one full interval at its own level, and the level changes only at a boundary."
     ],
     fig:"<svg viewBox='0 0 760 200' role='img' aria-label='NRZ-L encoding of 10110010' xmlns='http://www.w3.org/2000/svg'><rect x='0' y='0' width='760' height='200' fill='none'/><line x1='52' y1='62' x2='740' y2='62' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='66' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>+V</text><line x1='52' y1='110' x2='740' y2='110' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='114' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>0</text><line x1='52' y1='158' x2='740' y2='158' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='162' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>&minus;V</text><line x1='58.00' y1='44' x2='58.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='100.62' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='143.25' y1='44' x2='143.25' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='185.88' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='228.50' y1='44' x2='228.50' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='271.12' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='313.75' y1='44' x2='313.75' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='356.38' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='399.00' y1='44' x2='399.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='441.62' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='484.25' y1='44' x2='484.25' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='526.88' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='569.50' y1='44' x2='569.50' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='612.12' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='654.75' y1='44' x2='654.75' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='697.38' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='740.00' y1='44' x2='740.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><path d='M 58.00 62.00 L 143.25 62.00 L 143.25 158.00 L 228.50 158.00 L 228.50 62.00 L 313.75 62.00 L 313.75 62.00 L 399.00 62.00 L 399.00 158.00 L 484.25 158.00 L 484.25 158.00 L 569.50 158.00 L 569.50 62.00 L 654.75 62.00 L 654.75 158.00 L 740.00 158.00' fill='none' stroke='#5ee7f7' stroke-width='2.6' stroke-linejoin='miter' stroke-linecap='butt'/></svg>", figcap:"Polar NRZ-L, positive logic: 1 = +V, 0 = -V, one level per whole bit interval.",
     ans:"Levels: +, −, +, +, −, −, +, − (1 = +V, 0 = −V)."},
    {q:"A signal has four data levels with a pulse duration of 1 ms. Calculate the pulse rate and the bit rate. Then explain why the number of signal levels cannot be increased indefinitely in practice.",
     steps:[
       "Pulse rate (baud rate) = 1 / pulse duration = 1 / 0.001 s = <b>1000 baud</b>.",
       "Bits per signal element = log2 4 = 2, so bit rate = 1000 × 2 = <b>2000 bps</b>.",
       "More levels mean more bits per signal element, but each level then sits closer to its neighbours. Noise in the channel and the limited bandwidth of the medium blur them together, and the receiver can no longer tell which level was sent. The SNR therefore sets a ceiling on the number of usable levels."
     ],
     ans:"Pulse rate 1000 baud, bit rate 2000 bps. More levels are limited by noise and bandwidth, which make neighbouring levels impossible to distinguish."}
  ]
});

window.DC_DOCS.push({
  id: "sheet-5", tab: "ورقة 5", title: "Section Sheet 5", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s5-m1", q:"In the 2B1Q line coding scheme, the number of signal levels is ------------ and each signal element carries ------------ bits.", o:["2 levels, 1 bit","4 levels, 4 bits","8 levels, 3 bits","4 levels, 2 bits"], a:3,
     why:"2B1Q means 2 bits in 1 quaternary symbol: <b>4 levels, 2 bits</b> per signal element, so the baud rate is half the bit rate."},
    {id:"s5-m2", q:"MLT-3 (Multiline Transmission Three Level) uses ------------ signal levels.", o:["Three","Two","Four","Five"], a:0,
     why:"The name says it: <b>three</b> levels (+V, 0, −V), cycling through them on each 1 bit and staying at zero for 0."},
    {id:"s5-m3", q:"In pulse code modulation, the analog signal is first ------------.", o:["Quantized","Sampled","Encoded","Modulated"], a:1,
     why:"PCM runs <b>sampling → quantization → encoding</b>. Sampling comes first because you cannot quantize values you have not taken yet."},
    {id:"s5-m4", q:"According to the Nyquist theorem, the sampling rate must be at least ------------ the highest frequency contained in the signal.", o:["Equal to","Half of","Two times","Four times"], a:2,
     why:"Nyquist: sampling rate ≥ <b>2 ×</b> the highest frequency, otherwise the signal cannot be reconstructed."},
    {id:"s5-m5", q:"A sampling period of 125 µs corresponds to a sampling rate of ------------.", o:["800 samples per second","80,000 samples per second","125 samples per second","8000 samples per second"], a:3,
     why:"f = 1/T = 1 / 125 µs = <b>8000 samples per second</b>, the standard voice sampling rate."},
    {id:"s5-m6", q:"Telephone companies digitize voice assuming a maximum frequency of 4000 Hz. With 8 bits per sample, the bit rate is ------------.", o:["8 kbps","64 kbps","32 kbps","128 kbps"], a:1,
     why:"Sampling = 2 × 4000 = 8000 samples/s; bit rate = 8000 × 8 = <b>64 kbps</b>."},
    {id:"s5-m7", q:"In PCM quantization, the step size (Δ) is given by ------------, where the amplitude range is Xmax to Xmin and the number of levels is L.", o:["(Xmax - Xmin)/L","L/(Xmax - Xmin)","(Xmax + Xmin)/L","Xmax/L"], a:0,
     why:"The full range is divided into L equal steps, so Δ = <b>(Xmax − Xmin)/L</b>."},
    {id:"s5-m8", q:"Compared with PCM, delta modulation sends ------------ bit(s) per sample.", o:["Two","Four","n","One"], a:3,
     why:"Delta modulation sends <b>one bit</b> per sample: up or down relative to the previous sample. That is why it needs less bandwidth than PCM."},
    {id:"s5-m9", q:"Which serial transmission mode sends one start bit and one or more stop bits around each byte?", o:["Synchronous","Isochronous","Asynchronous","Parallel"], a:2,
     why:"<b>Asynchronous</b> transmission frames each byte with a start bit and stop bit(s), and the gap between bytes can vary."},
    {id:"s5-m10", q:"In PCM and DM, how is the signal reconstructed at the receiver?", o:["Both schemes use the quantized values","PCM uses quantized values and DM uses cumulative step sizes","Both schemes use cumulative step sizes","PCM uses cumulative step sizes and DM uses quantized values"], a:1,
     why:"PCM sends the quantized value itself, so the receiver uses it directly. DM sends only the direction of change, so the receiver must <b>accumulate the steps</b> to rebuild the sample."}
  ],
  tf: [
    {id:"s5-t1", q:"PCM is a type of pulse amplitude modulation (PAM).", a:true,
     why:"True. PCM is quantized PAM: the samples are amplitude-modulated pulses, then quantized and encoded."},
    {id:"s5-t2", q:"Delta modulation transmits the change from the previous sample.", a:true,
     why:"True. DM sends one bit saying whether the signal went up or down compared with the previous sample."},
    {id:"s5-t3", q:"In synchronous transmission, a start bit and a stop bit are added to every byte.", a:false,
     why:"False. That is asynchronous transmission. Synchronous transmission sends bits in a continuous stream with no start or stop bits, and the receiver groups them by timing."},
    {id:"s5-t4", q:"Delta modulation is more bandwidth efficient than PCM.", a:true,
     why:"True. DM sends one bit per sample instead of n bits, so it needs far less bandwidth. The price is a coarser, noisier reconstruction."},
    {id:"s5-t5", q:"In parallel transmission, the bits are sent one after another over a single link.", a:false,
     why:"False. That describes <b>serial</b> transmission. Parallel sends n bits at the same time over n separate wires."},
    {id:"s5-t6", q:"Quantization maps continuous infinite values to a smaller set of discrete finite values.", a:true,
     why:"True. Quantization rounds each sample to the nearest of L discrete levels."},
    {id:"s5-t7", q:"The sampling rate is the reciprocal of the sampling period.", a:true,
     why:"True. f = 1/T: 125 µs per sample means 8000 samples per second."},
    {id:"s5-t8", q:"PCM is cheaper and simpler to implement than delta modulation.", a:false,
     why:"False. It is the other way round: DM is simpler and cheaper because it needs only a comparator and an accumulator, while PCM needs full quantization and encoding."},
    {id:"s5-t9", q:"2B1Q is a bipolar line coding scheme that uses two signal levels.", a:false,
     why:"False. 2B1Q is bipolar but uses <b>four</b> levels (−3, −1, +1, +3), which is how each signal element carries two bits."},
    {id:"s5-t10", q:"MLT-3 is used in Ethernet and carries one bit per baud.", a:true,
     why:"True. MLT-3 is used in 100BASE-TX Ethernet and encodes one bit per signal element, using its three levels to keep the signal energy low."}
  ],
  essay: [
    {q:"An analog signal is converted to a digital signal using PCM. The amplitude values of the signal range from 20 V to -20 V and the number of quantization levels is 16. Find the step size, then find the binary code and the quantization error for the samples 18.0 V and -9.0 V.",
     steps:[
       "Range = Xmax − Xmin = 20 − (−20) = 40 V; L = 16 levels, so Δ = 40/16 = <b>2.5 V</b>.",
       "Levels are numbered 0 to 15 from the bottom: level k covers −20 + 2.5k up to −20 + 2.5(k+1), and its quantized value is the midpoint −20 + 2.5(k + 0.5).",
       "Sample 18.0 V: k = (18 − (−20)) / 2.5 = 38/2.5 = 15.2 → level <b>15</b>, code <b>1111</b>. Quantized value = −20 + 2.5(15.5) = 18.75 V, error = 18.75 − 18.0 = <b>+0.75 V</b>.",
       "Sample −9.0 V: k = (−9 + 20) / 2.5 = 11/2.5 = 4.4 → level <b>4</b>, code <b>0100</b>. Quantized value = −20 + 2.5(4.5) = −8.75 V, error = −8.75 − (−9.0) = <b>+0.25 V</b>.",
       "Both errors are smaller than half a step (1.25 V), which is the guarantee quantization gives."
     ],
     ans:"Δ = 2.5 V. 18.0 V → 1111, error +0.75 V. −9.0 V → 0100, error +0.25 V."},
    {q:"A voice signal has a bandwidth of 4 kHz and is encoded using PCM with 8 bits per sample, then transmitted using polar NRZ line coding. Find the sampling frequency, the number of quantization levels, the bit rate, the sampling period, the bit interval, and the transmission bandwidth.",
     steps:[
       "Sampling frequency = 2 × 4 kHz = <b>8000 samples/s</b>.",
       "Levels = 2^8 = <b>256</b>.",
       "Bit rate = 8000 × 8 = <b>64 kbps</b>.",
       "Sampling period = 1/8000 = <b>125 µs</b>.",
       "Bit interval = 1/64,000 = <b>15.625 µs</b>.",
       "Polar NRZ needs a low-pass channel with bandwidth N/2 = 64 kbps / 2 = <b>32 kHz</b>."
     ],
     ans:"8000 samples/s, 256 levels, 64 kbps, 125 µs, 15.625 µs, 32 kHz."},
    {q:"A complex low-pass signal has a bandwidth of 200 kHz. What is the minimum sampling rate for this signal? If 8 bits are used per sample, find the bit rate and the minimum bandwidth of the channel required to send the digitized signal.",
     steps:[
       "The highest frequency of a low-pass signal equals its bandwidth, 200 kHz, so the minimum sampling rate = 2 × 200 kHz = <b>400,000 samples/s</b>.",
       "Bit rate = 400,000 × 8 = <b>3.2 Mbps</b>.",
       "The minimum channel bandwidth for baseband transmission = N/2 = 3.2 Mbps / 2 = <b>1.6 MHz</b>."
     ],
     ans:"400,000 samples/s; 3.2 Mbps; 1.6 MHz."}
  ]
});

window.DC_DOCS.push({
  id: "sheet-6", tab: "ورقة 6", title: "Section Sheet 6", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s6-m1", q:"Modulation is the process by which ------------.", o:["The digital signal is quantized before transmission","The bandwidth of the channel is measured","Some characteristics of a carrier signal is varied in accordance with a modulating signal","The noise is removed from the channel"], a:2,
     why:"Modulation changes a property of a <b>carrier</b> (amplitude, frequency or phase) to follow the modulating signal, so the data can travel over a bandpass channel."},
    {id:"s6-m2", q:"For binary ASK, the bandwidth is B = (1 + d)S. In the worst case (d = 1), the bandwidth equals ------------.", o:["2S","S","3S","S/2"], a:0,
     why:"Substitute d = 1: B = (1 + 1)S = <b>2S</b>, so the bandwidth is twice the signal (baud) rate."},
    {id:"s6-m3", q:"Which digital-to-analog scheme is the most susceptible to noise, because noise has an impact on the amplitude?", o:["FSK","ASK","PSK","QAM"], a:1,
     why:"<b>ASK</b> carries the data in the amplitude, and noise adds to the amplitude directly. FSK and PSK are more robust because frequency and phase survive amplitude noise better."},
    {id:"s6-m4", q:"Which modulation technique provides a high SNR and is used for long-distance communication, but needs a larger bandwidth than ASK and PSK?", o:["ASK","PSK","QAM","FSK"], a:3,
     why:"<b>FSK</b>: using two frequencies makes it insensitive to amplitude noise, which is why it is used over long distances and by modems, at the cost of more bandwidth."},
    {id:"s6-m5", q:"Given a bandwidth of 5000 Hz for an 8-PSK signal, the baud rate and the bit rate (ideal case) are ------------.", o:["2500 baud and 7500 bps","5000 baud and 5000 bps","5000 baud and 15,000 bps","15,000 baud and 5000 bps"], a:2,
     why:"In the ideal case the bandwidth equals the baud rate: S = <b>5000 baud</b>. 8-PSK carries log2 8 = 3 bits per signal element, so the bit rate = 5000 × 3 = <b>15,000 bps</b>."},
    {id:"s6-m6", q:"The minimum bandwidth of QAM is ------------ the minimum bandwidth of ASK and PSK.", o:["Twice","The same as","Half","Four times"], a:1,
     why:"QAM uses the same carrier and the same baud rate, so its minimum bandwidth is the <b>same as</b> ASK and PSK, even though it carries more bits per signal element."},
    {id:"s6-m7", q:"8-QAM uses ------------.", o:["Two amplitudes and four phases","Eight different amplitudes","Four amplitudes and two phases","Eight different phases only"], a:0,
     why:"8-QAM combines <b>two amplitudes with four phases</b> (2 × 4 = 8 signal elements). That is how it gets 3 bits per signal element without needing eight distinct phases."},
    {id:"s6-m8", q:"The total bandwidth required for AM is ------------ the bandwidth of the audio signal.", o:["Equal to","Ten times","Two times","Half"], a:2,
     why:"AM produces an upper and a lower sideband, so B(AM) = <b>2 ×</b> the audio bandwidth B."},
    {id:"s6-m9", q:"For FM with a modulation index β = 4, the bandwidth required is ------------ the bandwidth of the audio signal.", o:["2 times","5 times","20 times","10 times"], a:3,
     why:"B = 2(1 + β)B = 2(1 + 4)B = <b>10B</b>."},
    {id:"s6-m10", q:"Analog-to-analog modulation is needed when ------------.", o:["The medium is bandpass in nature or only a bandpass channel is available","The signal to be sent is already digital","The channel is noiseless","The signal is baseband"], a:0,
     why:"Analog-to-analog modulation shifts a baseband analog signal into a band the channel passes, which is needed whenever the medium is <b>bandpass</b>."}
  ],
  tf: [
    {id:"s6-t1", q:"QAM is a combination of FSK and PSK.", a:false,
     why:"False. QAM combines <b>ASK</b> and PSK: it varies amplitude and phase together. FSK has nothing to do with it."},
    {id:"s6-t2", q:"ON-OFF keying (OOK) is a form of amplitude shift keying.", a:true,
     why:"True. OOK is binary ASK with one of the two amplitudes set to zero, so the carrier is simply switched on and off."},
    {id:"s6-t3", q:"ASK offers high bandwidth efficiency, and its modulation and demodulation are relatively low-cost.", a:true,
     why:"True as the course frames it: ASK needs only one carrier and B = 2S, less than FSK, and its hardware is the simplest of the three. Its weak point is noise, not bandwidth. The wording \"high\" is relative to FSK."},
    {id:"s6-t4", q:"FSK uses less bandwidth than ASK and PSK.", a:false,
     why:"False. FSK needs <b>more</b> bandwidth because it must leave room for two carrier frequencies plus the guard band between them."},
    {id:"s6-t5", q:"In BPSK, the phase of the carrier is changed to represent the data.", a:true,
     why:"True. BPSK uses two phases, 0° and 180°, one for each bit value."},
    {id:"s6-t6", q:"The total bandwidth required for AM is BAM = 2 x B.", a:true,
     why:"True. The carrier plus its two sidebands occupy twice the audio bandwidth."},
    {id:"s6-t7", q:"FM and PM have the same bandwidth formula, B = 2(1 + β)B.", a:true,
     why:"True. PM and FM behave the same way as far as bandwidth is concerned, so both use B = 2(1 + β)B."},
    {id:"s6-t8", q:"In digital modulation, shifting or keying of the amplitude, the frequency, or the phase of the carrier is performed.", a:true,
     why:"True. ASK shifts amplitude, FSK shifts frequency and PSK shifts phase; QAM combines amplitude and phase."},
    {id:"s6-t9", q:"4-PSK transmits one bit per signal element.", a:false,
     why:"False. 4-PSK has four phases, so it carries log2 4 = <b>2 bits</b> per signal element."},
    {id:"s6-t10", q:"Modulation cannot be used to share the bandwidth of a link.", a:false,
     why:"False. Modulation is exactly how several signals share one link: each is shifted onto its own band, which is the basis of FDM."}
  ],
  essay: [
    {q:"We have an available bandwidth of 100 kHz which spans from 200 to 300 kHz. What are the carrier frequency and the bit rate if we modulate our data by using binary ASK in the worst case?",
     steps:[
       "The carrier sits in the middle of the available band: fc = (200 + 300) / 2 = <b>250 kHz</b>.",
       "Worst case means d = 1, so B = (1 + d)S = 2S.",
       "100 kHz = 2S → S = <b>50 kbaud</b>.",
       "Binary ASK carries 1 bit per signal element, so bit rate = 50 kbaud × 1 = <b>50 kbps</b>."
     ],
     ans:"fc = 250 kHz, bit rate = 50 kbps."},
    {q:"Using the same available bandwidth of 100 kHz from 200 to 300 kHz, what are the carrier frequency and the bit rate if we use 4-ASK in the worst case instead of binary ASK?",
     steps:[
       "The carrier is unchanged: fc = <b>250 kHz</b>, in the middle of the band.",
       "The bandwidth formula is the same, so the worst case gives 100 kHz = 2S → S = <b>50 kbaud</b>.",
       "4-ASK has 4 levels, so each signal element carries log2 4 = 2 bits.",
       "Bit rate = 50 kbaud × 2 = <b>100 kbps</b>: twice the binary rate in the same bandwidth."
     ],
     ans:"fc = 250 kHz, bit rate = 100 kbps."},
    {q:"We have an audio signal with a bandwidth of 4 kHz. What is the bandwidth needed if we modulate the signal using AM? What is the bandwidth needed if we modulate it using FM with β = 4?",
     steps:[
       "AM: B(AM) = 2 × B = 2 × 4 kHz = <b>8 kHz</b>.",
       "FM: B(FM) = 2(1 + β)B = 2(1 + 4) × 4 kHz = 10 × 4 kHz = <b>40 kHz</b>.",
       "FM costs five times the bandwidth of AM here, which is the price of its much better noise immunity."
     ],
     ans:"AM: 8 kHz. FM with β = 4: 40 kHz."}
  ]
});

window.DC_DOCS.push({
  id: "sheet-7", tab: "ورقة 7", title: "Section Sheet 7", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s7-m1", q:"Multiplexing is used in data communications to achieve ------------.", o:["Privacy","Efficiency","Jamming","Encryption"], a:1,
     why:"Multiplexing lets several signals share one link, so the capacity of the medium is used fully: that is <b>efficiency</b>. Privacy is what spreading gives you."},
    {id:"s7-m2", q:"Spreading is used in data communications to achieve ------------.", o:["Efficiency","Lower bandwidth","Synchronization","Privacy and anti-jamming"], a:3,
     why:"Spread spectrum adds redundancy so the signal is hard to intercept and hard to jam: <b>privacy and anti-jamming</b>. It costs bandwidth, it does not save it."},
    {id:"s7-m3", q:"FDM is an ------------ multiplexing technique that combines analog signals.", o:["Analog","Digital","Time-division","Code-division"], a:0,
     why:"FDM shifts each signal onto its own frequency band, which only works on <b>analog</b> signals."},
    {id:"s7-m4", q:"Five channels, each with a 100-kHz bandwidth, are multiplexed with a guard band of 10 kHz between the channels. The minimum bandwidth of the link is ------------.", o:["500 kHz","550 kHz","540 kHz","600 kHz"], a:2,
     why:"5 channels × 100 kHz = 500 kHz, plus 4 guard bands (between 5 channels there are 4 gaps) × 10 kHz = 40 kHz, total <b>540 kHz</b>."},
    {id:"s7-m5", q:"WDM is an analog multiplexing technique used to combine ------------.", o:["Digital signals","Voice channels only","Spread spectrum signals","Optical signals"], a:3,
     why:"WDM is the optical version of FDM: several light wavelengths are combined onto one <b>fiber</b>."},
    {id:"s7-m6", q:"TDM is a ------------ multiplexing technique.", o:["Analog","Digital","Optical","Spread spectrum"], a:1,
     why:"TDM shares the link in time rather than in frequency, so it suits <b>digital</b> signals."},
    {id:"s7-m7", q:"In synchronous TDM, the data rate of the link is ------------ the data rate of each input channel, and the unit duration is ------------.", o:["n times faster, n times shorter","n times slower, n times longer","n times faster, n times longer","equal to, equal to"], a:0,
     why:"The link must carry n channels in the time one channel used to take, so its rate is <b>n times faster</b> and each unit is squeezed to <b>1/n</b> of its duration."},
    {id:"s7-m8", q:"In DSSS, the spreading factor L is equal to ------------.", o:["Tss/Ts","Ts x Tss","Bss x Bs","Ts/Tss"], a:0,
     why:"L = Bss/Bs = <b>Tss/Ts</b>: the ratio of the spread bandwidth to the original bandwidth, which equals the ratio of the chip duration to the bit duration."},
    {id:"s7-m9", q:"FHSS is an ------------ spread spectrum technique.", o:["Digital","Optical","Analog","Time-division"], a:2,
     why:"FHSS hops an analog carrier between frequencies, so it is an <b>analog</b> spread spectrum technique."},
    {id:"s7-m10", q:"In spread spectrum techniques, redundancy is added to the signal in order to ------------.", o:["Prevent eavesdropping and jamming","Increase the bandwidth of the original signal","Reduce the cost of the link","Increase the transmission delay"], a:0,
     why:"The redundancy is what makes the signal spread and hard to intercept or jam: <b>prevent eavesdropping and jamming</b>. Wider bandwidth is the side effect, not the goal."}
  ],
  tf: [
    {id:"s7-t1", q:"Multiplexing allows the simultaneous transmission of multiple signals across a single data link.", a:true,
     why:"True. That is the definition: many signals, one link, at the same time."},
    {id:"s7-t2", q:"FDM requires guard bands between the channels to prevent interference.", a:true,
     why:"True. Without a gap the modulated bands would overlap and interfere with each other."},
    {id:"s7-t3", q:"In WDM, a prism bends a beam of light based on the angle of incidence and the frequency.", a:true,
     why:"True. That is how a prism separates the combined wavelengths at the demultiplexer: each frequency bends by a different amount."},
    {id:"s7-t4", q:"Synchronous TDM needs no synchronization between the multiplexer and the demultiplexer.", a:false,
     why:"False. Synchronous TDM depends on both sides agreeing on the frame and slot timing; without that the demultiplexer cannot tell which slot belongs to which channel."},
    {id:"s7-t5", q:"In FHSS, the carrier frequency is hopped according to a pseudorandom sequence.", a:true,
     why:"True. The sender and receiver share the same pseudorandom sequence, so they hop together."},
    {id:"s7-t6", q:"In DSSS, a PN sequence is combined with the data stream before it is mixed with the RF carrier and transmitted.", a:true,
     why:"True. Each data bit is multiplied by the chip sequence, which spreads it, and only then is it modulated onto the carrier."},
    {id:"s7-t7", q:"The processing gain of a spread spectrum system is L = Bss/Bs.", a:true,
     why:"True. Processing gain is the ratio of the spread bandwidth to the original bandwidth."},
    {id:"s7-t8", q:"Spread spectrum reduces the bandwidth occupied by the original signal.", a:false,
     why:"False. It does the opposite: the signal occupies a much <b>wider</b> band than it needs, which is what makes it hard to detect and jam."},
    {id:"s7-t9", q:"TDM is an analog multiplexing technique.", a:false,
     why:"False. TDM is a <b>digital</b> technique: it gives each channel a time slot rather than a frequency band."},
    {id:"s7-t10", q:"Nested TDM is used to build the analog hierarchy.", a:false,
     why:"False. Nested TDM builds the <b>digital</b> hierarchy (DS-0 up to DS-4). The analog hierarchy is built with FDM."}
  ],
  essay: [
    {q:"Four 1-kbps connections are multiplexed together using synchronous TDM. A unit is 1 bit. Find the duration of one bit before multiplexing, the transmission rate of the link, the duration of a time slot, and the duration of a frame.",
     steps:[
       "Bit duration before multiplexing = 1 / 1 kbps = 1 ms = <b>1000 µs</b>.",
       "Link rate = n × channel rate = 4 × 1 kbps = <b>4 kbps</b>.",
       "Time slot = 1 / link rate = 1 / 4000 = <b>250 µs</b>.",
       "One frame carries one unit from each of the 4 channels, so frame duration = 4 × 250 µs = <b>1000 µs = 1 ms</b>.",
       "Note that the frame duration equals the original bit duration: each channel still gets one bit every 1 ms, exactly as before multiplexing."
     ],
     ans:"Bit duration 1000 µs, link rate 4 kbps, time slot 250 µs, frame 1000 µs (1 ms)."},
    {q:"A wireless communication system uses FHSS with 16 orthogonal carrier frequencies and an original signal bandwidth of 10 kHz. What is the bandwidth of the spread signal?",
     steps:[
       "In FHSS the spread bandwidth is the number of hop channels multiplied by the bandwidth of the original signal.",
       "Bss = 16 × 10 kHz = <b>160 kHz</b>.",
       "The spreading factor is therefore L = 160/10 = 16."
     ],
     ans:"160 kHz (spreading factor 16)."},
    {q:"A communication system uses DSSS. The bit duration of the original signal is 1 ms and the bit duration of the spread signal is 125 µs, with a spread spectrum bandwidth of 200 kHz. Find the spreading factor and the bandwidth of the original signal.",
     steps:[
       "Spreading factor L = Ts / Tss = 1 ms / 125 µs = 1000/125 = <b>8</b>.",
       "L = Bss / Bs, so Bs = Bss / L = 200 kHz / 8 = <b>25 kHz</b>."
     ],
     ans:"L = 8; original bandwidth = 25 kHz."}
  ]
});

window.DC_DOCS.push({
  id: "sheet-8", tab: "ورقة 8", title: "Section Sheet 8", meta: "Data Communication · 2 pages",
  mcq: [
    {id:"s8-m1", q:"Transmission media are located ------------.", o:["Above the application layer","Inside the data link layer","Between the transport and the network layers","Below the physical layer"], a:3,
     why:"The medium is what the physical layer transmits over, so it sits <b>below the physical layer</b> (some books call it layer 0)."},
    {id:"s8-m2", q:"Which of the following is a guided transmission medium?", o:["Radio waves","Fiber-optic cable","Microwaves","Infrared"], a:1,
     why:"A guided medium physically carries the signal along a path: twisted pair, coaxial and <b>fiber-optic</b> cable. The other three are unguided (wireless)."},
    {id:"s8-m3", q:"In a twisted-pair cable, more twists per unit of length mean ------------ quality.", o:["Better","Worse","Unchanged","Lower bandwidth"], a:0,
     why:"More twists cancel more of the induced noise and crosstalk, so the <b>better</b> the quality. That is why higher categories of UTP have more twists."},
    {id:"s8-m4", q:"The most common connector used with twisted-pair cable is the ------------.", o:["BNC connector","SC connector","RJ45 connector","ST connector"], a:2,
     why:"UTP uses the <b>RJ45</b> connector. BNC belongs to coaxial cable, SC and ST belong to fiber."},
    {id:"s8-m5", q:"A crossover cable is needed to connect ------------.", o:["Two NICs of the same type of interface","A computer to a switch","A computer to a hub","A router to a switch"], a:0,
     why:"When both ends are the same kind of interface, the transmit pair at one end must reach the receive pair at the other, so the pairs are <b>crossed</b>."},
    {id:"s8-m6", q:"Coaxial cables are categorized by their ------------ ratings.", o:["CAT (Category)","SC (Subscriber Channel)","MDI (Medium-Dependent Interface)","RG (Radio Guide)"], a:3,
     why:"Coaxial cables carry <b>RG</b> (Radio Guide) numbers, for example RG-6 or RG-59. CAT ratings belong to twisted pair."},
    {id:"s8-m7", q:"The connector used at the end of a coaxial cable to prevent the reflection of the signal is the ------------.", o:["BNC T connector","BNC terminator","RJ45 connector","ST connector"], a:1,
     why:"The <b>BNC terminator</b> absorbs the signal at the end of the bus so it does not reflect back and corrupt the next transmission."},
    {id:"s8-m8", q:"In a fiber-optic cable, the light beam is guided through the core by ------------.", o:["Reflection","Refraction","Diffraction","Absorption"], a:0,
     why:"The cladding has a lower refractive index, so light hitting the boundary at a shallow angle is totally <b>reflected</b> back into the core."},
    {id:"s8-m9", q:"Which of the following is a disadvantage of fiber-optic cable?", o:["Very high bandwidth","Immunity to electromagnetic interference","Unidirectional light propagation","Light weight"], a:2,
     why:"Light travels one way through a fiber, so you need <b>two fibers</b> for two-way communication. The other three are advantages, not disadvantages."},
    {id:"s8-m10", q:"Radio waves cover the frequency range ------------.", o:["1 GHz to 300 GHz","3 kHz to 1 GHz","300 GHz to 400 GHz","3 MHz to 30 MHz only"], a:1,
     why:"Radio waves run from <b>3 kHz to 1 GHz</b>. Above 1 GHz and up to 300 GHz are microwaves."}
  ],
  tf: [
    {id:"s8-t1", q:"Coaxial cable requires fewer repeaters than fiber-optic cable.", a:false,
     why:"False. It is the other way round: fiber has far lower attenuation, so it spans longer distances and needs <b>fewer</b> repeaters."},
    {id:"s8-t2", q:"Fiber-optic cable is immune to electromagnetic interference.", a:true,
     why:"True. The signal is light inside a dielectric, so there is nothing for an external electromagnetic field to induce a current in."},
    {id:"s8-t3", q:"Radio waves use omni-directional antennas.", a:true,
     why:"True. Radio waves propagate in all directions, so a single antenna can send to and receive from any receiver in range."},
    {id:"s8-t4", q:"Microwaves are used for unicast communication such as cellular telephones and satellite communication.", a:true,
     why:"True. Microwave links are line-of-sight and point-to-point (unidirectional), which is why they serve cellular backhaul and satellites."},
    {id:"s8-t5", q:"Infrared signals can pass through solid objects.", a:false,
     why:"False. Infrared cannot penetrate walls, which is exactly why it is confined to a room and cannot interfere with the room next door."},
    {id:"s8-t6", q:"The number of twists per unit of length determines the quality of a twisted-pair cable.", a:true,
     why:"True. More twists per unit length cancel more noise, so the cable is of higher quality."},
    {id:"s8-t7", q:"Unshielded twisted-pair (UTP) cable is covered with metal foil or braided mesh.", a:false,
     why:"False. That describes <b>shielded</b> twisted pair (STP). UTP has no metal shield, which is why it is cheaper and thinner."},
    {id:"s8-t8", q:"Fiber-optic cable has less signal attenuation than twisted-pair cable.", a:true,
     why:"True. That is why fiber runs for kilometres between repeaters while twisted pair needs one every few hundred metres."},
    {id:"s8-t9", q:"Microwaves at higher frequency ranges can penetrate walls.", a:false,
     why:"False. Higher frequencies penetrate less: microwaves need a clear line of sight and cannot pass through walls."},
    {id:"s8-t10", q:"Transmission media can be considered as belonging to layer 0.", a:true,
     why:"True. The medium sits below the physical layer and is often called layer 0, because the physical layer is defined in terms of it."}
  ],
  essay: [
    {q:"Compare twisted-pair, coaxial, and fiber-optic cable with respect to bandwidth, signal attenuation, immunity to electromagnetic interference, cost, and ease of installation.",
     steps:[
       "<b>Bandwidth</b>: twisted pair is the lowest (a few MHz to a few hundred MHz for the higher categories), coaxial is higher (hundreds of MHz), fiber is by far the highest (up to tens of THz of usable band).",
       "<b>Attenuation</b>: twisted pair loses the most and needs repeaters every few hundred metres; coaxial is better; fiber is best, spanning kilometres between repeaters.",
       "<b>Immunity to EMI</b>: twisted pair is the most exposed (twisting and shielding only reduce the effect), coaxial has a shield and is better, fiber is completely immune because it carries light.",
       "<b>Cost</b>: twisted pair is the cheapest per metre and the cheapest to terminate; coaxial is in the middle; fiber is the most expensive for cable, connectors and test equipment.",
       "<b>Ease of installation</b>: twisted pair is the easiest (thin, flexible, simple RJ45 termination); coaxial is harder and needs terminators; fiber is the hardest because it needs precision splicing and cannot be bent sharply."
     ],
     ans:"Bandwidth: fiber > coaxial > twisted pair. Attenuation: fiber lowest, coaxial middle, twisted pair highest. EMI immunity: fiber best, coaxial better, twisted pair worst. Cost and installation difficulty follow the same order, twisted pair cheapest and easiest."},
    {q:"Explain how a twisted-pair cable reduces the effect of noise, state the difference between UTP and STP, and explain when a crossover cable must be used.",
     steps:[
       "Each pair is twisted so that the two wires swap position along the length. External noise induces equal currents in both wires, and because the pair is read as a difference between them, the equal parts cancel out. Twisting also keeps the wires close together so crosstalk between pairs is reduced.",
       "<b>UTP</b> is unshielded: it relies on the twisting alone and has no metal covering. <b>STP</b> adds metal foil or braided mesh around the pairs, which blocks external interference but makes the cable thicker, heavier and more expensive.",
       "A crossover cable is used when the two devices on the link have the <b>same type of interface</b>, such as two computers NIC to NIC or a switch to a switch. Their transmit and receive pins are wired the same way, so the pairs must be crossed for transmit at one end to reach receive at the other. Connecting a computer to a switch or hub is the opposite case and uses a straight-through cable."
     ],
     ans:"Twisting cancels induced noise; UTP has no shield while STP has foil or braid; a crossover cable connects two interfaces of the same type."},
    {q:"Compare radio waves, microwaves, and infrared with respect to frequency range, antenna type, propagation, and typical applications.",
     steps:[
       "<b>Radio waves</b>: 3 kHz to 1 GHz. Omni-directional antennas. They propagate in all directions, can penetrate walls and follow the curvature of the earth, which makes them good for long distance and for reaching receivers you cannot see. Used for AM and FM radio, TV, cordless phones and paging.",
       "<b>Microwaves</b>: 1 GHz to 300 GHz. Uni-directional (parabolic) antennas. They travel in straight lines and need line of sight; they cannot penetrate walls and are affected by rain. Used for cellular telephones, satellite communication and point-to-point links.",
       "<b>Infrared</b>: 300 GHz to 400 THz. Signals are short range and confined to a room because they cannot pass through solid objects. Used for remote controls, infrared keyboards and short-range indoor links.",
       "The pattern is that the higher the frequency, the more directional the propagation and the smaller the antenna, but the less able the signal is to pass through obstacles."
     ],
     ans:"Radio 3 kHz-1 GHz omni-directional, penetrates walls (broadcast). Microwave 1-300 GHz uni-directional, line of sight (cellular, satellite). Infrared 300 GHz-400 THz, short range, cannot pass walls (remote controls)."}
  ]
});

window.DC_DOCS.push({
  id: "exam-a", tab: "امتحان A", kind: "exam", title: "Final Exam · Model A", meta: "CBS208 · 90 minutes · 30 marks",
  tf: [
    {id:"xa-t1", q:"In a fully connected mesh topology with n devices, the number of cable links is n(n - 1)/2.", a:true,
     why:"True. Every pair of devices gets one link, which is n(n-1)/2 links in total."},
    {id:"xa-t2", q:"A digital signal has an infinite number of levels.", a:false,
     why:"False. A digital signal has a <b>finite</b> number of levels; an analog signal is the one that can take infinitely many values."},
    {id:"xa-t3", q:"Attenuation means a loss of energy, and an amplifier is used to compensate for it.", a:true,
     why:"True. Attenuation is loss of energy with distance, and an amplifier (or repeater) restores the signal."},
    {id:"xa-t4", q:"In Manchester encoding, the transition at the middle of each bit provides synchronization.", a:true,
     why:"True. That mid-bit transition is the clock the receiver locks onto, which is why Manchester is self-synchronizing."},
    {id:"xa-t5", q:"NRZ-L is a self-synchronizing line coding scheme.", a:false,
     why:"False. A long run of identical bits in NRZ-L has no transitions at all, so the receiver loses the bit boundaries."},
    {id:"xa-t6", q:"The sampling rate must be at least twice the highest frequency contained in the signal.", a:true,
     why:"True. That is the Nyquist sampling theorem."},
    {id:"xa-t7", q:"In FSK, the amplitude of the carrier signal is varied to represent the data.", a:false,
     why:"False. FSK varies the <b>frequency</b> of the carrier; varying the amplitude is ASK."},
    {id:"xa-t8", q:"QAM is a combination of ASK and PSK.", a:true,
     why:"True. QAM changes amplitude and phase together, which is why it packs more bits into the same bandwidth."},
    {id:"xa-t9", q:"In DSSS, the spreading factor is the ratio of the spread bandwidth to the original bandwidth.", a:true,
     why:"True. L = Bss/Bs, which is also the ratio of the bit duration to the chip duration."},
    {id:"xa-t10", q:"Infrared signals can pass through solid objects such as walls.", a:false,
     why:"False. Infrared cannot penetrate solid objects, which confines it to a single room."}
  ],
  mcq: [
    {id:"xa-m1", q:"The OSI layer that is responsible for hop-to-hop delivery of a frame is the ------------.", o:["Network layer","Transport layer","Data link layer","Session layer"], a:2,
     why:"The <b>data link layer</b> moves a frame from one node to the next (hop-to-hop). The network layer handles end-to-end routing across many hops."},
    {id:"xa-m2", q:"In a star topology, if the central hub fails, ------------.", o:["the whole network goes down","only one device is affected","the network continues normally","the devices switch to a bus"], a:0,
     why:"Every device depends on the hub, so its failure takes down the whole network: that is the star's single point of failure."},
    {id:"xa-m3", q:"A sine wave completes 100 cycles in 0.5 s. Its frequency is ------------.", o:["50 Hz","100 Hz","500 Hz","200 Hz"], a:3,
     why:"f = cycles / time = 100 / 0.5 = <b>200 Hz</b>."},
    {id:"xa-m4", q:"A signal has a frequency of 10 MHz and a propagation speed of 3 x 10^8 m/s. Its wavelength is ------------.", o:["3 m","30 m","300 m","0.3 m"], a:1,
     why:"λ = v/f = 3 × 10^8 / 10 × 10^6 = <b>30 m</b>."},
    {id:"xa-m5", q:"A noiseless 4-kHz channel uses four signal levels. The maximum bit rate is ------------.", o:["16 kbps","8 kbps","4 kbps","32 kbps"], a:0,
     why:"Nyquist: 2 × 4000 × log2 4 = 2 × 4000 × 2 = <b>16 kbps</b>."},
    {id:"xa-m6", q:"A signal power drops from 10 mW to 1 mW. The loss in decibels is ------------.", o:["-1 dB","-20 dB","-10 dB","-100 dB"], a:2,
     why:"10 log10(1/10) = 10 log10(0.1) = <b>-10 dB</b>."},
    {id:"xa-m7", q:"In polar RZ encoding, the signal returns to zero ------------.", o:["at the end of each bit interval","only for the bit 1","only for the bit 0","in the middle of each bit interval"], a:3,
     why:"RZ returns to the zero level <b>in the middle</b> of every bit, which provides the synchronisation."},
    {id:"xa-m8", q:"In the 2B1Q scheme, each signal element carries ------------ and the scheme uses ------------ levels.", o:["2 bits, 4 levels","1 bit, 2 levels","3 bits, 8 levels","4 bits, 4 levels"], a:0,
     why:"2B1Q = 2 bits in 1 quaternary symbol: <b>2 bits, 4 levels</b>."},
    {id:"xa-m9", q:"In PCM, the number of quantization levels when 8 bits are used per sample is ------------.", o:["8","256","128","512"], a:1,
     why:"L = 2^8 = <b>256</b> levels."},
    {id:"xa-m10", q:"Delta modulation transmits ------------ per sample.", o:["two bits","eight bits","n bits","one bit"], a:3,
     why:"DM sends a single bit per sample: up or down from the previous value."},
    {id:"xa-m11", q:"The digital-to-analog scheme that is most susceptible to noise is ------------.", o:["FSK","PSK","ASK","QAM"], a:2,
     why:"<b>ASK</b> carries the data in the amplitude, which is exactly what noise adds to."},
    {id:"xa-m12", q:"For FM with a modulation index beta = 4, the bandwidth required is ------------ the bandwidth of the audio signal.", o:["10 times","2 times","5 times","20 times"], a:0,
     why:"B = 2(1 + β)B = 2 × 5 × B = <b>10B</b>."},
    {id:"xa-m13", q:"Five 100-kHz channels are multiplexed with a 10-kHz guard band between them. The minimum bandwidth of the link is ------------.", o:["500 kHz","540 kHz","550 kHz","600 kHz"], a:1,
     why:"5 × 100 kHz + 4 × 10 kHz = 500 + 40 = <b>540 kHz</b>. Four gaps, not five."},
    {id:"xa-m14", q:"In synchronous TDM with n input channels, the data rate of the link is ------------ the data rate of one channel.", o:["n times less than","equal to","twice","n times"], a:3,
     why:"The link must carry all n channels' bits in the time one channel would take, so it runs <b>n times</b> faster."},
    {id:"xa-m15", q:"The most common connector used with a twisted-pair cable is the ------------.", o:["BNC connector","SC connector","RJ45 connector","ST connector"], a:2,
     why:"Twisted pair uses the <b>RJ45</b> connector; BNC is coaxial and SC/ST are fiber."}
  ],
  essay: [
    {q:"A sine wave is represented by s(t) = 10 sin(4000 pi t + 45 degrees). Find its amplitude, frequency, period and phase in degrees. Find its wavelength if the propagation speed is 3 x 10^8 m/s.",
     steps:[
       "Amplitude = the factor in front of the sine: <b>10 V</b>.",
       "2πf = 4000π → f = <b>2000 Hz</b>.",
       "T = 1/f = 1/2000 = <b>0.0005 s = 0.5 ms</b>.",
       "Phase = <b>45°</b>.",
       "λ = v/f = 3 × 10^8 / 2000 = <b>150,000 m = 150 km</b>."
     ],
     ans:"A = 10 V, f = 2000 Hz, T = 0.5 ms, φ = 45°, λ = 150 km."},
    {q:"A channel has a bandwidth of 1 MHz and an SNR of 63. Find the channel capacity using Shannon theorem. Then find the number of signal levels needed to achieve this capacity using Nyquist theorem.",
     steps:[
       "Shannon: C = B log2(1 + SNR) = 10^6 × log2(64) = 10^6 × 6 = <b>6 Mbps</b>.",
       "Nyquist: bit rate = 2 × B × log2 L → 6 × 10^6 = 2 × 10^6 × log2 L.",
       "log2 L = 3 → L = 2^3 = <b>8 levels</b>."
     ],
     ans:"C = 6 Mbps; 8 signal levels."},
    {q:"Draw the Manchester encoding of the data stream 10110100. Mark the bit boundaries and the levels.",
     steps:[
       "Manchester gives every bit a transition in the middle, and that transition is the clock. One bit is therefore two signal elements, so the baud rate is twice the bit rate.",
       "Using the IEEE 802.3 convention: bit 0 = high for the first half then low for the second half; bit 1 = low for the first half then high for the second half.",
       "Stream 10110100: bit 1 → low/high, bit 0 → high/low, bit 1 → low/high, bit 1 → low/high, bit 0 → high/low, bit 0 → high/low, bit 1 → low/high, bit 0 → high/low.",
       "The drawing below marks each bit boundary and the mid-bit transition inside each bit."
     ],
     fig:"<svg viewBox='0 0 760 200' role='img' aria-label='Manchester encoding of 10110100' xmlns='http://www.w3.org/2000/svg'><rect x='0' y='0' width='760' height='200' fill='none'/><line x1='52' y1='62' x2='740' y2='62' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='66' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>+V</text><line x1='52' y1='110' x2='740' y2='110' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='114' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>0</text><line x1='52' y1='158' x2='740' y2='158' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='162' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>&minus;V</text><line x1='58.00' y1='44' x2='58.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='100.62' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='143.25' y1='44' x2='143.25' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='185.88' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='228.50' y1='44' x2='228.50' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='271.12' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='313.75' y1='44' x2='313.75' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='356.38' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='399.00' y1='44' x2='399.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='441.62' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='484.25' y1='44' x2='484.25' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='526.88' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='569.50' y1='44' x2='569.50' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='612.12' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='654.75' y1='44' x2='654.75' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='697.38' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='740.00' y1='44' x2='740.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><path d='M 58.00 158.00 L 100.62 158.00 L 100.62 62.00 L 143.25 62.00 L 143.25 62.00 L 185.88 62.00 L 185.88 158.00 L 228.50 158.00 L 228.50 158.00 L 271.12 158.00 L 271.12 62.00 L 313.75 62.00 L 313.75 158.00 L 356.38 158.00 L 356.38 62.00 L 399.00 62.00 L 399.00 62.00 L 441.62 62.00 L 441.62 158.00 L 484.25 158.00 L 484.25 158.00 L 526.88 158.00 L 526.88 62.00 L 569.50 62.00 L 569.50 62.00 L 612.12 62.00 L 612.12 158.00 L 654.75 158.00 L 654.75 62.00 L 697.38 62.00 L 697.38 158.00 L 740.00 158.00' fill='none' stroke='#5ee7f7' stroke-width='2.6' stroke-linejoin='miter' stroke-linecap='butt'/><circle cx='100.62' cy='110' r='3' fill='#a78bfa'/><circle cx='185.88' cy='110' r='3' fill='#a78bfa'/><circle cx='271.12' cy='110' r='3' fill='#a78bfa'/><circle cx='356.38' cy='110' r='3' fill='#a78bfa'/><circle cx='441.62' cy='110' r='3' fill='#a78bfa'/><circle cx='526.88' cy='110' r='3' fill='#a78bfa'/><circle cx='612.12' cy='110' r='3' fill='#a78bfa'/><circle cx='697.38' cy='110' r='3' fill='#a78bfa'/></svg>", figcap:"Manchester, IEEE 802.3 convention: 0 = high-to-low at mid-bit, 1 = low-to-high. The mid-bit transition is the clock.",
     ans:"Each bit is two half-intervals with a guaranteed transition in the middle; baud rate = 2 × bit rate."},
    {q:"An analog signal with values from 0 V to 8 V is sampled and encoded with PCM using 6 bits per sample. Find the number of levels and the quantization step size, then find the binary code and the quantization error for the samples 4.5 V and 7.6 V.",
     steps:[
       "Levels L = 2^6 = <b>64</b>.",
       "Step size Δ = (8 − 0) / 64 = <b>0.125 V</b>.",
       "Levels are numbered 0 to 63; level k covers kΔ up to (k+1)Δ, with quantized value (k + 0.5)Δ.",
       "Sample 4.5 V: k = 4.5 / 0.125 = 36 → code <b>100100</b>. Quantized value = 36.5 × 0.125 = 4.5625 V, error = 4.5625 − 4.5 = <b>+0.0625 V</b>.",
       "Sample 7.6 V: k = 7.6 / 0.125 = 60.8 → level <b>60</b> → code <b>111100</b>. Quantized value = 60.5 × 0.125 = 7.5625 V, error = 7.5625 − 7.6 = <b>-0.0375 V</b>.",
       "Both errors are below half a step (0.0625 V), as quantization guarantees."
     ],
     ans:"64 levels, Δ = 0.125 V. 4.5 V → 100100, error +0.0625 V. 7.6 V → 111100, error −0.0375 V."},
    {q:"An available bandwidth of 200 kHz spans from 400 kHz to 600 kHz. Find the carrier frequency and the bit rate if binary ASK is used in the worst case. Then find the bit rate if 4-ASK is used instead.",
     steps:[
       "Carrier frequency = middle of the band = (400 + 600) / 2 = <b>500 kHz</b>.",
       "Worst case for ASK: B = (1 + d)S = 2S → 200 kHz = 2S → S = <b>100 kbaud</b>.",
       "Binary ASK: 1 bit per signal element → bit rate = <b>100 kbps</b>.",
       "4-ASK: log2 4 = 2 bits per signal element → bit rate = 100 kbaud × 2 = <b>200 kbps</b>."
     ],
     ans:"fc = 500 kHz. Binary ASK: 100 kbps. 4-ASK: 200 kbps."}
  ]
});

window.DC_DOCS.push({
  id: "exam-b", tab: "امتحان B", kind: "exam", title: "Final Exam · Model B", meta: "CBS208 · 90 minutes · 30 marks",
  tf: [
    {id:"xb-t1", q:"A protocol is a set of rules that governs data communication.", a:true,
     why:"True. A protocol is the agreement on syntax, semantics and timing that lets two devices exchange data."},
    {id:"xb-t2", q:"In a bus topology, a fault in the backbone cable affects only the device nearest to the fault.", a:false,
     why:"False. A break in the backbone cuts the bus, so every device on the far side of the break loses the network."},
    {id:"xb-t3", q:"The frequency of a signal is the number of changes in a unit of time, measured in hertz.", a:true,
     why:"True. One hertz is one cycle (change) per second."},
    {id:"xb-t4", q:"A composite signal is a combination of simple sine waves with different frequencies, amplitudes and phases.", a:true,
     why:"True. Fourier analysis expresses any composite signal as a sum of sine waves of different frequency, amplitude and phase."},
    {id:"xb-t5", q:"In baseband transmission, we need a bandpass channel.", a:false,
     why:"False. Baseband needs a <b>low-pass</b> channel, one that starts at 0 Hz."},
    {id:"xb-t6", q:"Bipolar AMI uses three levels, and the binary 0 is represented by the zero level.", a:true,
     why:"True. AMI uses +V, 0 and −V: bit 0 is the zero level and bit 1 alternates between +V and −V."},
    {id:"xb-t7", q:"In asynchronous transmission, there may be a variable gap between the bytes.", a:true,
     why:"True. The start and stop bits frame each byte, so the sender can pause for any length of time between bytes."},
    {id:"xb-t8", q:"The bandwidth of a QAM signal is greater than that of an ASK signal with the same baud rate.", a:false,
     why:"False. QAM has the same minimum bandwidth as ASK and PSK at the same baud rate; it just carries more bits per signal element."},
    {id:"xb-t9", q:"WDM is an analog multiplexing technique used to combine optical signals.", a:true,
     why:"True. WDM combines several light wavelengths onto one fiber, so it is the optical form of analog multiplexing."},
    {id:"xb-t10", q:"Fiber-optic cable needs more frequent repeaters than coaxial cable.", a:false,
     why:"False. Fiber has much lower attenuation, so it needs repeaters far <b>less</b> often than coaxial cable."}
  ],
  mcq: [
    {id:"xb-m1", q:"The number of cable links needed for a fully connected mesh of 6 devices is ------------.", o:["6","12","30","15"], a:3,
     why:"n(n-1)/2 = 6 × 5 / 2 = <b>15</b> links."},
    {id:"xb-m2", q:"The OSI layer that is responsible for end-to-end delivery of the whole message is the ------------.", o:["network layer","transport layer","data link layer","physical layer"], a:1,
     why:"The <b>transport layer</b> is responsible for process-to-process, end-to-end delivery of the entire message."},
    {id:"xb-m3", q:"A signal has a period of 4 ms. Its frequency is ------------.", o:["250 Hz","4 Hz","40 Hz","400 Hz"], a:0,
     why:"f = 1/T = 1 / 0.004 = <b>250 Hz</b>."},
    {id:"xb-m4", q:"The bandwidth of a composite signal that contains frequencies from 2 kHz to 10 kHz is ------------.", o:["2 kHz","10 kHz","8 kHz","12 kHz"], a:2,
     why:"Bandwidth = highest − lowest = 10 − 2 = <b>8 kHz</b>."},
    {id:"xb-m5", q:"A signal travels through a medium and its power is reduced to one half. The attenuation in dB is about ------------.", o:["-2 dB","-3 dB","-10 dB","-20 dB"], a:1,
     why:"10 log10(0.5) ≈ <b>-3 dB</b>. Halving the power is always a 3 dB loss."},
    {id:"xb-m6", q:"For a noiseless channel with a bandwidth of 3000 Hz and four signal levels, the maximum bit rate is ------------.", o:["6,000 bps","3,000 bps","24,000 bps","12,000 bps"], a:3,
     why:"Nyquist: 2 × 3000 × log2 4 = 2 × 3000 × 2 = <b>12,000 bps</b>."},
    {id:"xb-m7", q:"In bipolar AMI encoding, the binary 0 is encoded as ------------.", o:["the zero level","a positive level","a negative level","a mid-bit transition"], a:0,
     why:"In AMI, 0 is the <b>zero level</b>; only the 1s alternate between positive and negative."},
    {id:"xb-m8", q:"A line coding scheme with r = 1/2 means that ------------.", o:["two data elements are carried by one signal element","two signal elements are needed for each data element","the baud rate is twice the bit rate","the scheme has four levels"], a:1,
     why:"r is data elements per signal element, so r = 1/2 means each data element needs <b>two signal elements</b>, and the baud rate is twice the bit rate."},
    {id:"xb-m9", q:"The number of quantization levels for a 4-bit PCM code is ------------.", o:["4","8","16","32"], a:2,
     why:"L = 2^4 = <b>16</b> levels."},
    {id:"xb-m10", q:"In asynchronous transmission, each byte is surrounded by ------------.", o:["one start bit and one or more stop bits","two start bits and two stop bits","a preamble and a checksum","no extra bits"], a:0,
     why:"Each byte gets a start bit and one or more stop bits, which is what lets the receiver find the byte boundaries."},
    {id:"xb-m11", q:"Which digital-to-analog scheme uses both amplitude and phase to represent the data?", o:["ASK","FSK","PSK","QAM"], a:3,
     why:"<b>QAM</b> changes amplitude and phase together, which is how it fits more bits into the same bandwidth."},
    {id:"xb-m12", q:"The total bandwidth required for AM, in terms of the audio signal bandwidth B, is ------------.", o:["B","4B","2B","10B"], a:2,
     why:"AM needs room for the carrier plus two sidebands, so B(AM) = <b>2B</b>."},
    {id:"xb-m13", q:"In FHSS, the carrier frequency is hopped according to ------------.", o:["the data bits themselves","a pseudorandom sequence known to the sender and receiver","the channel noise level","a fixed time schedule only"], a:1,
     why:"The hop pattern is a <b>pseudorandom sequence</b> shared by sender and receiver, so only they can follow it."},
    {id:"xb-m14", q:"In spread spectrum, redundancy is added to the signal in order to ------------.", o:["prevent eavesdropping and jamming","increase the data rate","reduce the cost of the link","reduce the transmission delay"], a:0,
     why:"The redundancy spreads the signal so it is hard to intercept or jam: <b>prevent eavesdropping and jamming</b>."},
    {id:"xb-m15", q:"A crossover cable is used to connect ------------.", o:["a computer to a switch","a computer to a hub","a router to a modem","two NICs of the same type of interface"], a:3,
     why:"A crossover cable is for two interfaces of the <b>same type</b>, so the transmit pair at one end lands on the receive pair at the other."}
  ],
  essay: [
    {q:"A network has 10 devices. Find the number of cable links needed for a fully connected mesh topology, and the number of ports required in each device.",
     steps:[
       "Links = n(n-1)/2 = 10 × 9 / 2 = <b>45 links</b>.",
       "Ports per device = n-1 = <b>9 ports</b>, one for each of the other devices."
     ],
     ans:"45 links, 9 ports per device."},
    {q:"A non-periodic composite signal has a bandwidth of 40 MHz with a middle frequency of 300 MHz. Find the lowest and the highest frequency. If the signal is sent over a channel, what is the minimum bandwidth required?",
     steps:[
       "The middle frequency is the centre of the band, so the band extends 40/2 = 20 MHz either side of it.",
       "Lowest frequency = 300 − 20 = <b>280 MHz</b>.",
       "Highest frequency = 300 + 20 = <b>320 MHz</b>.",
       "The channel must pass the whole band, so its minimum bandwidth = highest − lowest = <b>40 MHz</b>."
     ],
     ans:"280 MHz and 320 MHz; minimum channel bandwidth 40 MHz."},
    {q:"A signal passes through 4 cascaded points P1 to P4. The decibel values are +3 dB from P1 to P2, -5 dB from P2 to P3 and +2 dB from P3 to P4. Find the total decibel value, state whether it is a gain or a loss, and find the power at P4 if the power at P1 is 4 mW.",
     steps:[
       "Total = +3 − 5 + 2 = <b>0 dB</b>.",
       "0 dB means the total gain is exactly the total loss, so neither a gain nor a loss: the power comes out unchanged.",
       "P4 = P1 × 10^(0/10) = 4 × 1 = <b>4 mW</b>."
     ],
     ans:"0 dB, neither gain nor loss; P4 = 4 mW."},
    {q:"A voice signal with a bandwidth of 4 kHz is encoded using PCM with 8 bits per sample and transmitted using polar NRZ. Find the sampling frequency, the number of levels, the bit rate, the sampling period, the bit interval and the minimum transmission bandwidth.",
     steps:[
       "Sampling frequency = 2 × 4 kHz = <b>8000 samples/s</b>.",
       "Levels = 2^8 = <b>256</b>.",
       "Bit rate = 8000 × 8 = <b>64 kbps</b>.",
       "Sampling period = 1/8000 = <b>125 µs</b>.",
       "Bit interval = 1/64,000 = <b>15.625 µs</b>.",
       "Polar NRZ needs a low-pass channel of bandwidth N/2 = <b>32 kHz</b>."
     ],
     ans:"8000 samples/s, 256 levels, 64 kbps, 125 µs, 15.625 µs, 32 kHz."},
    {q:"Four 2-kbps connections are multiplexed using synchronous TDM, and one unit is 1 bit. Find the bit duration before multiplexing, the transmission rate of the link, the duration of one time slot and the duration of one frame.",
     steps:[
       "Bit duration before multiplexing = 1 / 2000 = <b>0.5 ms = 500 µs</b>.",
       "Link rate = 4 × 2 kbps = <b>8 kbps</b>.",
       "Time slot = 1 / 8000 = <b>125 µs</b>.",
       "Frame = 4 slots × 125 µs = <b>500 µs</b>, which is exactly the original bit duration."
     ],
     ans:"500 µs, 8 kbps, 125 µs, 500 µs."}
  ]
});

window.DC_DOCS.push({
  id: "exam-c", tab: "امتحان C", kind: "exam", title: "Final Exam · Model C", meta: "CBS208 · 90 minutes · 30 marks",
  tf: [
    {id:"xc-t1", q:"In a ring topology, each device is connected to exactly two neighbours.", a:true,
     why:"True. Two neighbours per device is what forms the closed ring."},
    {id:"xc-t2", q:"The physical layer is responsible for moving frames from one node to the next.", a:false,
     why:"False. Frames are the unit of the <b>data link layer</b>; the physical layer moves individual bits."},
    {id:"xc-t3", q:"A periodic signal completes a pattern within a measurable time frame called a period.", a:true,
     why:"True. The period is the time one full pattern takes to repeat."},
    {id:"xc-t4", q:"The bit interval is the number of bits sent in one second.", a:false,
     why:"False. Bits per second is the <b>bit rate</b>. The bit interval is the time one bit lasts, the reciprocal of the bit rate."},
    {id:"xc-t5", q:"Differential Manchester encoding uses three signal levels.", a:false,
     why:"False. Differential Manchester uses <b>two</b> levels. The three-level schemes are AMI and MLT-3."},
    {id:"xc-t6", q:"Quantization is the process of mapping continuous infinite values to a smaller set of discrete finite values.", a:true,
     why:"True. Each sample is rounded to one of L discrete levels."},
    {id:"xc-t7", q:"In QAM, the minimum bandwidth is the same as that of ASK and PSK.", a:true,
     why:"True. At the same baud rate QAM occupies the same minimum bandwidth as ASK and PSK."},
    {id:"xc-t8", q:"Multiplexing is a technique that allows several signals to share one data link.", a:true,
     why:"True. That is the definition of multiplexing."},
    {id:"xc-t9", q:"In FHSS, the spread signal occupies a narrower band than the original signal.", a:false,
     why:"False. The spread signal occupies a <b>much wider</b> band: that is the whole point of spread spectrum."},
    {id:"xc-t10", q:"Radio waves use omni-directional antennas.", a:true,
     why:"True. Radio waves radiate in all directions, so one antenna reaches every receiver in range."}
  ],
  mcq: [
    {id:"xc-m1", q:"The number of ports required in each device of a fully connected mesh of 8 devices is ------------.", o:["7","8","14","28"], a:0,
     why:"Each device needs one port per link to another device: n − 1 = <b>7</b>. (28 would be the total number of links, not the ports per device.)"},
    {id:"xc-m2", q:"A signal changes instantaneously. Its frequency is ------------.", o:["zero","one","infinite","undefined"], a:2,
     why:"A change in zero time means zero period, so the frequency is <b>infinite</b>."},
    {id:"xc-m3", q:"If a periodic signal has a period of 20 ms, its frequency is ------------.", o:["20 Hz","50 Hz","2 Hz","200 Hz"], a:1,
     why:"f = 1/T = 1 / 0.02 = <b>50 Hz</b>."},
    {id:"xc-m4", q:"The bandwidth of a channel that carries frequencies from 1 MHz to 5 MHz is ------------.", o:["1 MHz","5 MHz","6 MHz","4 MHz"], a:3,
     why:"Bandwidth = highest − lowest = 5 − 1 = <b>4 MHz</b>."},
    {id:"xc-m5", q:"The maximum bit rate of a noiseless 2-kHz channel using eight signal levels is ------------.", o:["12 kbps","6 kbps","4 kbps","24 kbps"], a:0,
     why:"Nyquist: 2 × 2000 × log2 8 = 2 × 2000 × 3 = <b>12 kbps</b>."},
    {id:"xc-m6", q:"A signal with a bandwidth of 1 MHz and an SNR of 255 has a channel capacity of ------------.", o:["4 Mbps","8 Mbps","2 Mbps","16 Mbps"], a:1,
     why:"C = B log2(1 + SNR) = 10^6 × log2(256) = 10^6 × 8 = <b>8 Mbps</b>."},
    {id:"xc-m7", q:"In differential Manchester encoding, the bit is represented by ------------.", o:["the level of the signal at the middle of the bit","the amplitude of the signal","the number of transitions in the whole frame","the presence or absence of a transition at the beginning of the bit"], a:3,
     why:"Differential Manchester always transitions in the middle (for the clock); the <b>bit value</b> is whether or not there is a transition at the <b>start</b> of the interval."},
    {id:"xc-m8", q:"In MLT-3, the signal uses ------------.", o:["two levels","four levels","three levels","eight levels"], a:2,
     why:"MLT-3 uses <b>three</b> levels: +V, 0 and −V, cycling on each 1 bit."},
    {id:"xc-m9", q:"In PCM, the quantized values are ------------.", o:["encoded as streams of bits","sent directly as analog pulses","converted back to the original samples","used as the sampling rate"], a:0,
     why:"After quantization each level is <b>encoded as a bit pattern</b>, which is the final step of PCM."},
    {id:"xc-m10", q:"In synchronous transmission, the receiver is responsible for ------------.", o:["adding start and stop bits","generating a fixed gap between bytes","converting the signal to analog","grouping the bits"], a:3,
     why:"There are no start or stop bits in synchronous transmission, so the receiver must <b>group the incoming bits</b> into bytes using the shared clock."},
    {id:"xc-m11", q:"In 8-QAM, the number of amplitudes and phases used is ------------.", o:["four amplitudes and two phases","two amplitudes and four phases","eight amplitudes","eight phases only"], a:1,
     why:"8-QAM combines <b>two amplitudes with four phases</b>: 2 × 4 = 8 signal elements, 3 bits each."},
    {id:"xc-m12", q:"The bandwidth needed for an AM signal whose audio bandwidth is 5 kHz is ------------.", o:["5 kHz","2.5 kHz","10 kHz","50 kHz"], a:2,
     why:"B(AM) = 2 × B = 2 × 5 kHz = <b>10 kHz</b>."},
    {id:"xc-m13", q:"In WDM, a prism bends a beam of light based on ------------.", o:["the angle of incidence and the frequency","the amplitude of the signal","the phase of the carrier","the length of the fiber only"], a:0,
     why:"A prism splits the combined beam because each <b>frequency</b> is bent by a different amount at a given <b>angle of incidence</b>."},
    {id:"xc-m14", q:"The processing gain of a spread spectrum system is ------------.", o:["L = Bs/Bss","L = Bss x Bs","L = Ts x Tss","L = Bss/Bs"], a:3,
     why:"Processing gain is the spread bandwidth divided by the original bandwidth: <b>L = Bss/Bs</b>."},
    {id:"xc-m15", q:"In a fiber-optic cable, light is guided through the core by ------------.", o:["refraction","reflection","diffraction","absorption"], a:1,
     why:"Total internal <b>reflection</b> at the core/cladding boundary keeps the light inside the core."}
  ],
  essay: [
    {q:"A channel has a bandwidth of 500 kHz and an SNR of 1023. Find the channel capacity using Shannon theorem, then find the number of signal levels needed to reach it.",
     steps:[
       "C = B log2(1 + SNR) = 500,000 × log2(1024) = 500,000 × 10 = <b>5 Mbps</b>.",
       "Nyquist: bit rate = 2 × B × log2 L → 5 × 10^6 = 2 × 500,000 × log2 L.",
       "log2 L = 5 → L = 2^5 = <b>32 levels</b>."
     ],
     ans:"C = 5 Mbps; 32 signal levels."},
    {q:"Draw the bipolar AMI encoding of the data stream 10110010. Mark the bit boundaries and the levels.",
     steps:[
       "AMI is bipolar with three levels: bit 0 is always the zero level, and bit 1 alternates between positive and negative voltage.",
       "Stream 10110010: 1 → +V, 0 → 0, 1 → −V, 1 → +V, 0 → 0, 0 → 0, 1 → −V, 0 → 0.",
       "The alternation of the 1s is what keeps the average at zero, so AMI has no DC component. The drawing below marks each bit boundary and level."
     ],
     fig:"<svg viewBox='0 0 760 200' role='img' aria-label='AMI encoding of 10110010' xmlns='http://www.w3.org/2000/svg'><rect x='0' y='0' width='760' height='200' fill='none'/><line x1='52' y1='62' x2='740' y2='62' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='66' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>+V</text><line x1='52' y1='110' x2='740' y2='110' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='114' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>0</text><line x1='52' y1='158' x2='740' y2='158' stroke='#1e2c44' stroke-width='1' stroke-dasharray='4 5'/><text x='46' y='162' fill='#7d8ca8' font-size='12' font-weight='700' text-anchor='end'>&minus;V</text><line x1='58.00' y1='44' x2='58.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='100.62' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='143.25' y1='44' x2='143.25' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='185.88' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='228.50' y1='44' x2='228.50' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='271.12' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='313.75' y1='44' x2='313.75' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='356.38' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='399.00' y1='44' x2='399.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='441.62' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='484.25' y1='44' x2='484.25' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='526.88' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='569.50' y1='44' x2='569.50' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='612.12' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>1</text><line x1='654.75' y1='44' x2='654.75' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><text x='697.38' y='30' fill='#cfe0f5' font-size='14' font-weight='800' text-anchor='middle'>0</text><line x1='740.00' y1='44' x2='740.00' y2='176' stroke='#24324a' stroke-width='1' stroke-dasharray='3 4'/><path d='M 58.00 62.00 L 143.25 62.00 L 143.25 110.00 L 228.50 110.00 L 228.50 158.00 L 313.75 158.00 L 313.75 62.00 L 399.00 62.00 L 399.00 110.00 L 484.25 110.00 L 484.25 110.00 L 569.50 110.00 L 569.50 158.00 L 654.75 158.00 L 654.75 110.00 L 740.00 110.00' fill='none' stroke='#5ee7f7' stroke-width='2.6' stroke-linejoin='miter' stroke-linecap='butt'/></svg>", figcap:"Bipolar AMI: 0 = zero level, 1 alternates between +V and -V.",
     ans:"Levels: +, 0, −, +, 0, 0, −, 0. Ones alternate in polarity, zeros sit at zero."},
    {q:"An analog signal with values from -20 V to 20 V is encoded using PCM with 16 levels. Find the quantization step, then find the binary code and the quantization error for the samples 18.0 V and -9.0 V.",
     steps:[
       "Δ = (20 − (−20)) / 16 = 40/16 = <b>2.5 V</b>.",
       "Levels 0 to 15 from the bottom; level k covers −20 + 2.5k to −20 + 2.5(k+1), with midpoint −20 + 2.5(k + 0.5).",
       "18.0 V: k = 38/2.5 = 15.2 → level <b>15</b> → code <b>1111</b>; quantized 18.75 V, error <b>+0.75 V</b>.",
       "−9.0 V: k = 11/2.5 = 4.4 → level <b>4</b> → code <b>0100</b>; quantized −8.75 V, error <b>+0.25 V</b>."
     ],
     ans:"Δ = 2.5 V. 18.0 V → 1111, +0.75 V. −9.0 V → 0100, +0.25 V."},
    {q:"An audio signal has a bandwidth of 5 kHz. Find the bandwidth needed if it is modulated using AM, and the bandwidth needed if it is modulated using FM with beta = 4.",
     steps:[
       "AM: B = 2 × 5 kHz = <b>10 kHz</b>.",
       "FM: B = 2(1 + β)B = 2(1 + 4) × 5 kHz = 10 × 5 kHz = <b>50 kHz</b>."
     ],
     ans:"AM: 10 kHz. FM with β = 4: 50 kHz."},
    {q:"A DSSS system spreads a signal of 20 kHz to a bandwidth of 500 kHz. Find the spreading factor. If the original bit duration is 2 ms, find the chip duration.",
     steps:[
       "Spreading factor L = Bss / Bs = 500 kHz / 20 kHz = <b>25</b>.",
       "L is also the ratio of bit duration to chip duration: L = Ts / Tss.",
       "Tss = Ts / L = 2 ms / 25 = <b>0.08 ms = 80 µs</b>."
     ],
     ans:"L = 25; chip duration 80 µs."}
  ]
});

window.DC_DOCS.push({
  id: "exam-d", tab: "امتحان D", kind: "exam", title: "Final Exam · Model D", meta: "CBS208 · 90 minutes · 30 marks",
  tf: [
    {id:"xd-t1", q:"A star topology needs fewer cables than a mesh topology with the same number of devices.", a:true,
     why:"True. A star needs n links (one per device), while a mesh needs n(n-1)/2. For 10 devices that is 10 against 45."},
    {id:"xd-t2", q:"A digital signal can have more than two levels, and each level can send more than one bit.", a:true,
     why:"True. With L levels each signal element carries log2 L bits, so 4 levels send 2 bits at a time."},
    {id:"xd-t3", q:"Signal distortion means that the signal changes its form or shape.", a:true,
     why:"True. Distortion changes the shape of a composite signal because its frequencies arrive with different delays."},
    {id:"xd-t4", q:"In polar NRZ-L, the bit 1 is represented by a positive voltage and the bit 0 by a negative voltage.", a:true,
     why:"True. That is polar NRZ-L with positive logic: one level for each bit value, held for the whole interval."},
    {id:"xd-t5", q:"The baud rate is always greater than or equal to the bit rate.", a:false,
     why:"False. The baud rate is greater than the bit rate only when r < 1 (Manchester, 2 signal elements per bit). With 2B1Q, r = 2, so the baud rate is <b>half</b> the bit rate."},
    {id:"xd-t6", q:"Delta modulation sends the change from the previous sample rather than the sample value itself.", a:true,
     why:"True. That is what lets DM use a single bit per sample."},
    {id:"xd-t7", q:"FSK uses a larger bandwidth than ASK, so it is less bandwidth efficient.", a:true,
     why:"True. FSK must leave room for two carrier frequencies and the guard band between them."},
    {id:"xd-t8", q:"TDM is an analog multiplexing technique.", a:false,
     why:"False. TDM is <b>digital</b>: it divides the link into time slots rather than frequency bands."},
    {id:"xd-t9", q:"In a twisted-pair cable, more twists per unit of length give better quality.", a:true,
     why:"True. More twists cancel more noise and crosstalk, which is how the higher cable categories are made."},
    {id:"xd-t10", q:"Microwaves at higher frequency ranges can penetrate walls.", a:false,
     why:"False. The higher the frequency, the worse the penetration. Microwaves need line of sight and cannot pass through walls."}
  ],
  mcq: [
    {id:"xd-m1", q:"The number of cable links needed to connect 5 devices in a mesh topology is ------------.", o:["5","10","20","25"], a:1,
     why:"n(n-1)/2 = 5 × 4 / 2 = <b>10</b> links."},
    {id:"xd-m2", q:"The three types of impairments of a signal are attenuation, distortion and ------------.", o:["modulation","multiplexing","quantization","noise"], a:3,
     why:"The three impairments are attenuation, distortion and <b>noise</b>. The other three are techniques, not impairments."},
    {id:"xd-m3", q:"A sine wave has a frequency of 60 Hz. Its period is ------------.", o:["60 ms","6 ms","16.67 ms","1.67 ms"], a:2,
     why:"T = 1/60 = 0.01667 s = <b>16.67 ms</b>."},
    {id:"xd-m4", q:"The bit rate of a signal is 4000 bps. The bit interval is ------------.", o:["250 microseconds","4000 microseconds","400 microseconds","25 microseconds"], a:0,
     why:"Bit interval = 1/4000 s = 0.00025 s = <b>250 µs</b>."},
    {id:"xd-m5", q:"A signal has four data levels with a pulse duration of 1 ms. The baud rate is ------------.", o:["4000 baud","250 baud","2000 baud","1000 baud"], a:3,
     why:"Baud rate = 1 / pulse duration = 1/0.001 = <b>1000 baud</b>. The number of levels affects the bit rate, not the baud rate."},
    {id:"xd-m6", q:"In Manchester encoding, the baud rate is ------------ the bit rate.", o:["half","twice","equal to","four times"], a:1,
     why:"Each bit is sent as two signal elements, so the signal rate is <b>twice</b> the bit rate."},
    {id:"xd-m7", q:"In polar NRZ-L with positive logic, the bit 0 is represented by ------------.", o:["a negative voltage","the zero level","a positive voltage","a mid-bit transition"], a:0,
     why:"Positive logic: 1 = positive voltage, so 0 = <b>negative</b> voltage."},
    {id:"xd-m8", q:"The number of bits per signal element for a scheme with 8 levels is ------------.", o:["3","8","2","4"], a:0,
     why:"log2 8 = <b>3</b> bits per signal element."},
    {id:"xd-m9", q:"The Nyquist sampling theorem states that the sampling rate must be at least ------------ the highest frequency.", o:["equal to","two times","half of","four times"], a:1,
     why:"At least <b>two times</b> the highest frequency, otherwise the signal cannot be reconstructed."},
    {id:"xd-m10", q:"In PCM, the quantization error is ------------.", o:["the difference between two consecutive samples","the step size multiplied by the number of levels","always zero","the difference between the quantized value and the actual sample value"], a:3,
     why:"Quantization error is the gap between the <b>quantized value</b> and the <b>actual sample</b>; it is never larger than half a step, but it is not zero."},
    {id:"xd-m11", q:"In 8-PSK, each signal element carries ------------.", o:["3 bits","1 bit","2 bits","8 bits"], a:0,
     why:"log2 8 = <b>3 bits</b> per signal element."},
    {id:"xd-m12", q:"The digital-to-analog scheme that provides a high SNR and is used for long-distance communication, but needs a larger bandwidth, is ------------.", o:["ASK","PSK","FSK","QAM"], a:2,
     why:"<b>FSK</b>: two frequencies make it immune to amplitude noise, at the cost of bandwidth."},
    {id:"xd-m13", q:"Five channels of 200 kHz each are multiplexed with a 20-kHz guard band between them. The link bandwidth is ------------.", o:["1000 kHz","1080 kHz","1100 kHz","1200 kHz"], a:1,
     why:"5 × 200 kHz + 4 × 20 kHz = 1000 + 80 = <b>1080 kHz</b>. Four gaps between five channels."},
    {id:"xd-m14", q:"Radio waves cover the frequency range ------------.", o:["3 kHz to 1 GHz","1 GHz to 300 GHz","300 GHz to 400 GHz","3 MHz to 30 MHz only"], a:0,
     why:"Radio waves run from <b>3 kHz to 1 GHz</b>; 1 to 300 GHz is the microwave range."},
    {id:"xd-m15", q:"The connector used at the end of a coaxial cable to prevent reflection of the signal is the ------------.", o:["BNC T connector","RJ45 connector","BNC terminator","ST connector"], a:2,
     why:"The <b>BNC terminator</b> absorbs the signal at the end of the bus so nothing reflects back."}
  ],
  essay: [
    {q:"A sine wave is represented by s(t) = -2 + 6 sin(600 pi t + 90 degrees). Find its maximum value, minimum value, frequency and phase in degrees.",
     steps:[
       "The sine part swings between −6 and +6 around the DC offset −2.",
       "Maximum = −2 + 6 = <b>4 V</b>; minimum = −2 − 6 = <b>−8 V</b>.",
       "2πf = 600π → f = <b>300 Hz</b>.",
       "Phase = <b>90°</b>.",
       "The DC offset shifts the whole wave down by 2 V, but it does not change the frequency or the phase."
     ],
     ans:"Max 4 V, min −8 V, f = 300 Hz, φ = 90°."},
    {q:"A digital signal is transmitted with a bit rate of 100 Mbps. Find the baud rate for Manchester, for bipolar AMI and for 2B1Q.",
     steps:[
       "S = B / r, where r is the number of data elements per signal element.",
       "<b>Manchester</b>: r = 1/2 (two signal elements per bit) → S = 100/0.5 = <b>200 Mbaud</b>.",
       "<b>Bipolar AMI</b>: r = 1 → S = <b>100 Mbaud</b>.",
       "<b>2B1Q</b>: r = 2 (two bits per signal element, four levels) → S = 100/2 = <b>50 Mbaud</b>."
     ],
     ans:"Manchester 200 Mbaud, AMI 100 Mbaud, 2B1Q 50 Mbaud."},
    {q:"An available bandwidth of 100 kHz spans from 200 kHz to 300 kHz. Find the carrier frequency and the bit rate if 8-ASK is used in the worst case, and then if 8-PSK is used in the ideal case.",
     steps:[
       "Carrier = middle of the band = <b>250 kHz</b> in both cases.",
       "<b>8-ASK, worst case</b>: B = (1 + d)S = 2S → 100 kHz = 2S → S = 50 kbaud. With 8 levels each signal element carries 3 bits → bit rate = 50 × 3 = <b>150 kbps</b>.",
       "<b>8-PSK, ideal case</b>: B = S → S = 100 kbaud. Each signal element carries 3 bits → bit rate = 100 × 3 = <b>300 kbps</b>.",
       "The ideal case doubles the rate because the bandwidth is fully used as the baud rate instead of twice it."
     ],
     ans:"fc = 250 kHz. 8-ASK worst case: 150 kbps. 8-PSK ideal case: 300 kbps."},
    {q:"A wireless system uses FHSS with 32 orthogonal carrier frequencies and an original signal bandwidth of 4 kHz. Find the bandwidth of the spread signal. If the original bit duration is 0.5 ms, find the bit duration of the spread signal.",
     steps:[
       "Spread bandwidth = number of hop channels × original bandwidth = 32 × 4 kHz = <b>128 kHz</b>.",
       "The spreading factor is L = 32, and the bit is squeezed by the same factor: Tss = Ts / L.",
       "Tss = 0.5 ms / 32 = <b>0.015625 ms = 15.625 µs</b>."
     ],
     ans:"Spread bandwidth 128 kHz; spread bit duration 15.625 µs."},
    {q:"Compare twisted-pair cable and fiber-optic cable with respect to bandwidth, attenuation, immunity to electromagnetic interference and cost.",
     steps:[
       "<b>Bandwidth</b>: twisted pair carries up to a few hundred MHz (high categories), while fiber carries tens of THz of usable band, so fiber wins by orders of magnitude.",
       "<b>Attenuation</b>: twisted pair loses signal quickly and needs repeaters every few hundred metres; fiber has very low attenuation and runs for kilometres between repeaters.",
       "<b>Immunity to EMI</b>: twisted pair only reduces noise by twisting (and shielding in STP), so it is still affected; fiber carries light and is completely immune.",
       "<b>Cost</b>: twisted pair is the cheapest cable and the cheapest to install (simple RJ45 termination); fiber costs far more for cable, connectors and splicing equipment.",
       "The trade-off is therefore bandwidth and distance against price and ease of installation."
     ],
     ans:"Fiber wins on bandwidth, attenuation and EMI immunity; twisted pair wins on cost and ease of installation."}
  ]
});
