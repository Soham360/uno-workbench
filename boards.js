'use strict';

// Board-local geometry is in millimeters, with USB facing left.
// Pin definitions use label:signal where the silkscreen and sketch names differ.
const boardProfiles = (() => {
  const pitch = 2.54;
  const series = (count, start = 0, prefix = '') =>
    Array.from({length: count}, (_, i) => prefix + (i + start));
  const row = (x, z, labels, style = 'socket', dx = pitch, dz = 0) => ({
    style, pins: labels.split(' ').map((text, i) => {
      const [label, signal = label] = text.split(':');
      return {label, signal, x: x + i * dx, z: z + i * dz};
    })
  });
  const analog = count => series(count, 0, 'A');
  const power = 'NC IOREF RESET 3V3 5V GND GND VIN';
  const shieldHeaders = (scl, sda) => [
    row(18.8, 2.54, `SCL:${scl} SDA:${sda} AREF GND 13 12 11 10 9 8`),
    row(45.25, 2.54, '7 6 5 4 3 2 TX:1 RX:0'),
    row(28.0, 50.8, power),
    row(50.86, 50.8, 'A0 A1 A2 A3 A4 A5')
  ];
  const spi = (x, z, miso, sck, mosi, style = 'post') => [
    row(x, z, `MISO:${miso} SCK:${sck} RESET`, style, 0, pitch),
    row(x + pitch, z, `5V MOSI:${mosi} GND`, style, 0, pitch)
  ];
  const shieldHoles = [[13.97, 2.54], [15.24, 50.8], [66.04, 7.62], [66.04, 35.56]];
  const shield = {
    family: 'Arduino', size: [68.58, 53.34], color: '#087d89', v: 5, led: 13,
    pwm: [3, 5, 6, 9, 10, 11], analog: analog(6), analogNumbers: true,
    aliases: [14, 15, 16, 17, 18, 19], holes: shieldHoles, shape: 'shield'
  };
  const atmega32u4 = {
    pwm: [3, 5, 6, 9, 10, 11, 13],
    analog: [...analog(6), 4, 6, 8, 9, 10, 12], aliases: [18, 19, 20, 21, 22, 23]
  };
  const nano = {
    family: 'Arduino', size: [45, 18], color: '#157d8a', v: 5, led: 13,
    pwm: [3, 5, 6, 9, 10, 11], analog: analog(8), analogNumbers: true,
    aliases: [14, 15, 16, 17, 18, 19], inputOnly: ['A6', 'A7'],
    headers: [
      row(4.72, 1.38, '12 11 10 9 8 7 6 5 4 3 2 GND RST:RESET RX:0 TX:1', 'post'),
      row(4.72, 16.62, '13 3V3 REF:AREF A0 A1 A2 A3 A4 A5 A6 A7 5V RST:RESET GND VIN', 'post')
    ]
  };
  const pico = {
    family: 'Raspberry Pi', size: [51, 21], color: '#177445', v: 3.3, led: 25,
    pwm: [...series(23), 26, 27, 28].map(Number), analog: [26, 27, 28],
    holes: [[2, 2], [2, 19], [49, 2], [49, 19]],
    headers: [
      row(1.37, 1.4, 'VBUS VSYS GND 3V3_EN 3V3 ADC_VREF 28 27 AGND:GND 26 RUN 22 GND 21 20 19 18 GND 17 16', 'pad'),
      row(1.37, 19.6, '0 1 GND 2 3 4 5 GND 6 7 8 9 GND 10 11 12 13 GND 14 15', 'pad')
    ]
  };
  const esp32 = {
    family: 'Espressif', size: [48.26, 27.94], color: '#24282a', v: 3.3, max: 4095,
    led: null, inputOnly: [34, 35, 36, 39], analog: [36, 39, 34, 35, 32, 33, 25, 26, 27, 14, 12, 13, 4, 0, 2, 15],
    pwm: [0, 1, 2, 3, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33],
    headers: [
      row(1.27, 1.27, '5V CMD D3 D2 13 GND 12 14 27 26 25 33 32 35 34 VN:39 VP:36 EN 3V3', 'post'),
      row(1.27, 26.67, 'CLK D0 D1 15 2 0 4 16 17 5 18 19 GND 21 RX:3 TX:1 22 23 GND', 'post')
    ]
  };
  const megaEnd = (even, z) =>
    row(97.79 + (even ? 0 : 2.54), z, `5V ${series(16).map(i => 22 + i * 2 + (even ? 0 : 1)).join(' ')} GND`, 'socket', 0, pitch);

  // Component entries: kind, x, z, followed by kind-specific dimensions or markings.
  const profiles = {
    'Uno R3': {
      ...shield, mark: 'UNO', model: 'ATmega328P',
      headers: [...shieldHeaders('A5', 'A4'), ...spi(61, 23, 12, 13, 11), ...spi(5, 5.1, 'USB_MISO', 'USB_SCK', 'USB_MOSI')],
      parts: [['usbB',3,11], ['jack',4,44], ['dip',46,34,34,7.6,28,'ATMEGA328P'], ['chip',19,12,5,5,32,'16U2'], ['cap',16,38], ['cap',16,45], ['crystal',25,28], ['button',5,20], ['led',28,16], ['power',61,16], ['passive',22,17,5], ['passive',22,43,3]]
    },
    'Uno R4 Minima': {
      ...shield, mark: 'UNO R4 MINIMA', model: 'Renesas RA4M1',
      headers: [...shieldHeaders('A5', 'A4'), ...spi(61, 23, 'CIPO_B', 'SCK_B', 'COPI_B'),
        row(7, 3.5, 'SWDIO SWCLK NC TX1 RESET', 'debug', 1.27),
        row(7, 4.77, '5V GND GND RX1 GND', 'debug', 1.27)],
      parts: [['usbC',2,12], ['jack',4,44], ['chip',35,26,10,10,64,'RA4M1'], ['cap',15,40], ['button',6,22], ['led',49,10], ['power',61,16], ['crystal',22,24], ['passive',14,17,5], ['passive',41,33,6]]
    },
    'Uno R4 WiFi': {
      ...shield, mark: 'UNO R4 WiFi', model: 'Renesas RA4M1 + ESP32-S3-MINI',
      headers: [
        ...shieldHeaders('A5', 'A4'), ...spi(61, 23, 12, 13, 11),
        row(5.7, 6.5, 'ESP42 ESP41 ESP43 ESP0 ESP44 GND', 'debug', 1.27),
        row(19.6, 50.8, 'OFF GND VRTC', 'pad'),
        row(66, 37.5, 'GND 3V3 SDA:SDA_QWIIC SCL:SCL_QWIIC', 'connector', 0, 1)
      ],
      parts: [['usbC',2,12], ['jack',4,44], ['chip',54,12,8,8,64,'RA4M1'], ['radio',13,22,13,12,0,'ESP32-S3'], ['matrix',47,30], ['button',5,22], ['jst',65.5,39], ['led',33,11], ['power',61,9], ['passive',15,14,6], ['passive',24,40,5]]
    },
    'Mega 2560 Rev3': {
      ...shield, size: [101.6, 53.34], mark: 'MEGA 2560', model: 'ATmega2560',
      holes: [[13.97,2.54], [15.24,50.8], [66.04,7.62], [66.04,35.56], [90.17,2.54], [96.52,50.8]],
      pwm: [...series(12, 2).map(Number), 44, 45, 46], analog: analog(16), aliases: series(16, 54).map(Number),
      headers: [
        ...shieldHeaders(21, 20).slice(0, 3),
        row(65.57, 2.54, '14 15 16 17 18 19 SDA:20 SCL:21'),
        row(50.86, 50.8, analog(8).join(' ')),
        row(72.45, 50.8, series(8, 8, 'A').join(' ')),
        megaEnd(true, 5.08), megaEnd(false, 5.08), ...spi(62, 29, 50, 52, 51), ...spi(5, 5.1, 'USB_MISO', 'USB_SCK', 'USB_MOSI')
      ],
      parts: [['usbB',3,11], ['jack',4,44], ['chip',50,26,14,14,100,'ATMEGA2560'], ['chip',21,11,5,5,32,'16U2'], ['cap',15,38], ['cap',15,45], ['button',5,21], ['crystal',38,20], ['led',29,10], ['power',61,13], ['passive',27,35,6], ['passive',74,19,6], ['passive',82,34,5]]
    },
    'Leonardo': {
      ...shield, ...atmega32u4, mark: 'LEONARDO', model: 'ATmega32U4',
      headers: [...shieldHeaders(3, 2), ...spi(61, 24, 14, 15, 16)],
      parts: [['microUSB',2,12], ['jack',4,44], ['chip',35,25,10,10,44,'32U4'], ['cap',15,37], ['cap',15,45], ['button',6,22], ['crystal',22,27], ['led',28,10], ['power',60,14], ['passive',14,16,5], ['passive',43,35,6]]
    },
    'Nano': {
      ...nano, mark: 'NANO', model: 'ATmega328P',
      parts: [['miniUSB',3,9], ['chip',23,9,7,7,32,'328P'], ['button',14,9], ['crystal',30,9], ['led',9,5.4], ['power',9,12.6], ['passive',27,5,4]],
      headers: [...nano.headers, ...spi(40.5, 6.4, 12, 13, 11)]
    },
    'Nano Every': {
      ...nano, color: '#197d83', mark: 'NANO EVERY', model: 'ATmega4809',
      pwm: [3, 5, 6, 9, 10], aliases: series(8, 14).map(Number), inputOnly: [],
      headers: nano.headers.map(header => ({...header, style: 'pad'})),
      parts: [['microUSB',2.2,9], ['chip',22,9,7,7,48,'4809'], ['chip',11.5,9,4,4,24,'SAMD11'], ['button',36,9], ['led',30,5.5], ['power',31,12.5], ['passive',33,6,4]]
    },
    'Micro': {
      ...nano, ...atmega32u4, size: [48,18], mark: 'MICRO', model: 'ATmega32U4', inputOnly: [],
      headers: [
        row(3.68, 1.38, '12 11 10 9 8 7 6 5 4 3 2 GND RST:RESET RX:0 TX:1 SS:17 MOSI:16', 'post'),
        row(3.68, 16.62, '13 3V3 AREF A0 A1 A2 A3 A4 A5 NC NC 5V RST:RESET GND VIN MISO:14 SCK:15', 'post'),
        ...spi(44, 6.4, 14, 15, 16)
      ],
      parts: [['microUSB',2,9], ['chip',25,9,7,7,44,'32U4'], ['button',11,9], ['led',16,5.5], ['power',16,12.5], ['crystal',32,9], ['passive',34,5,4]]
    },
    'Raspberry Pi Pico': {
      ...pico, mark: 'PICO', model: 'RP2040',
      headers: [...pico.headers, row(49.4, 7.96, 'SWDIO GND SWCLK', 'pad', 0, pitch)],
      parts: [['microUSB',2,10.5], ['button',11,9], ['chip',25,10.5,7,7,56,'RP2040'], ['chip',33,9,3,3,8,'FLASH'], ['led',6.5,6], ['crystal',20,10.7], ['passive',16,5.3,6], ['passive',30,14,5]]
    },
    'Raspberry Pi Pico W': {
      ...pico, mark: 'PICO W', model: 'RP2040 + CYW43439', led: 'WL_LED',
      headers: [...pico.headers, row(29, 8, 'SWDIO GND SWCLK', 'pad', 0, pitch)],
      parts: [['microUSB',2,10.5], ['button',11,9], ['chip',24,10,7,7,56,'RP2040'], ['radio',38.5,10.5,15,13,0,'CYW43439'], ['led',6.5,6], ['crystal',18,11], ['passive',15,5.3,6]]
    },
    'ESP32-DevKitC V4': {
      ...esp32, mark: 'ESP32-DEVKITC', model: 'ESP32-WROOM-32',
      parts: [['microUSB',1,14], ['button',4,5], ['button',4,23], ['radio',41,14,25.5,18,0,'ESP32-WROOM-32'], ['antenna',51.2,14,6.2,18], ['chip',17,14,5,5,28,'CP2102'], ['power',8,9], ['passive',22,9,6], ['passive',14,20,5]]
    },
    'ESP32-S3-DevKitC-1 v1.1': {
      ...esp32, size: [62.74,25.4], mark: 'ESP32-S3-DEVKITC', model: 'ESP32-S3-WROOM-1 (N8)', inputOnly: [46], analog: series(20,1).map(Number),
      pwm: [...series(22), ...series(13,35), 48].map(Number).filter(pin => pin !== 46),
      headers: [
        row(1.27, 1.27, 'G:GND 5V 14 13 12 11 10 9 46 3 8 18 17 16 15 7 6 5 4 RST:EN 3V3 3V3', 'post'),
        row(1.27, 24.13, 'G:GND G:GND 19 20 21 47 48 45 0 35 36 37 38 39 40 41 42 2 1 RX:44 TX:43 G:GND', 'post')
      ],
      parts: [['microUSB',2,6.3], ['microUSB',2,19.1], ['button',10,5], ['button',10,20.4], ['radio',46.5,12.7,19,18,0,'ESP32-S3-WROOM-1'], ['antenna',59.2,12.7,6.2,18], ['chip',17,14,5,5,28,'CP2102'], ['rgb',27.5,16], ['power',12.5,11], ['passive',25,7,7], ['passive',25,20,7]]
    }
  };
  // Every exposed terminal gets its own physical endpoint. Repeated signals share a net.
  for (const profile of Object.values(profiles)) {
    const [width, depth] = profile.size;
    profile.w = width / 10;
    profile.h = depth / 10;
    profile.ports = new Set(profile.headers.flatMap(({pins}) => pins.map(pin => pin.signal))
      .filter(signal => /^\d+$|^A\d+$/.test(signal)));
    if (profile.led != null) profile.ports.add(String(profile.led));
  }
  return profiles;
})();

const pcbTop = .16;
const pinHeight = {socket: .98, post: .63, pad: pcbTop + .018, debug: .47, connector: .49};

function buildBoard(p) {
  const profile = p.profile;
  const [width, depth] = profile.size;
  const mmX = x => (x - width / 2) / 10;
  const mmZ = z => (z - depth / 2) / 10;
  const top = pcbTop;
  const silver = '#bac4c6', dark = '#20262a', gold = '#d7b272';
  const block = (x,z,w,d,h,color,y=top) => box(p,mmX(x),y,mmZ(z),w/10,h/10,d/10,color);
  const round = (x,z,r,h,color,y=top) => cylinder(p,mmX(x),y,mmZ(z),r/10,h/10,color);
  const path = profile.shape === 'shield'
    ? [[0,0],[width-2.54,0],[width-2.54,4],[width,6.54],[width,depth-3.2],[width-3.2,depth],[0,depth]]
    : [[0,0],[width,0],[width,depth],[0,depth]];
  const point = ([x,z], y) => [mmX(x),y,mmZ(z)];
  for (let i = 0; i < path.length; i++) {
    const a = path[i], b = path[(i+1)%path.length];
    face(p,[point(a,0),point(b,0),point(b,top),point(a,top)],shade(profile.color,i%2?.73:.62));
  }
  const circle = (x,z,r) => range(20).map(i => {
    const theta = i * Math.PI / 10;
    return [x+r*Math.cos(theta), z+r*Math.sin(theta)];
  });
  const holes = profile.holes ?? [];
  face(p,path.map(v=>point(v,top)),profile.color,undefined,
    holes.map(([x,z])=>circle(x,z,1.4).map(v=>point(v,top))));
  for (const [x,z] of holes) {
    face(p,circle(x,z,1.84).map(v=>point(v,top+.004)),silver,undefined,
      [circle(x,z,1.4).map(v=>point(v,top+.004))]);
  }
  paintFaces();

  for (const pin of p.pins) {
    const x = pin.x*10 + width/2, z = pin.z*10 + depth/2;
    if (pin.style === 'post') {
      block(x,z,2.50,2.50,2.2,'#1a1d20');
      block(x,z,1.3,1.3,.25,gold,top+.22);
      block(x,z,.64,.64,2.5,'#c8c5b7',top+.22);
    } else if (pin.style === 'debug') {
      block(x,z,1.23,1.23,1.6,dark);
      block(x,z,.49,.49,1.5,gold,top+.16);
    } else if (pin.style === 'connector') {
      block(x,z,1,.36,.14,gold,top+.32);
    } else if (pin.style === 'pad') {
      face(p,circle(x,z,.94).map(v=>point(v,top+.012)),gold);
      face(p,circle(x,z,.44).map(v=>point(v,top+.016)),'#132921');
    } else {
      block(x,z,2.54,2.54,8,'#171b1e');
      block(x,z,1.46,1.46,.10,'#4d5457',top+.80);
      block(x,z,.98,.98,.025,'#060a0b',top+.81);
    }
  }

  const showPortFront = Math.sin(yaw+p.r)<0;
  const port = (x,z,w,d,h) => {
    block(x,z,w,d,h,silver);
    if (!showPortFront) return;
    const front = mmX(x-w/2)-.001;
    const opening = (at,lo,hi,half,color)=>face(p,[
      [at,top+lo/10,mmZ(z-half)],[at,top+lo/10,mmZ(z+half)],
      [at,top+hi/10,mmZ(z+half)],[at,top+hi/10,mmZ(z-half)]
    ],color);
    opening(front,.42,h-.42,d/2-.45,'#192024');
    opening(front-.002,h*.36,h*.36+.5,d*.28,'#d9d9cd');
  };
  const markings = [];
  for (const [kind,x,z,w,d,pins,name] of profile.parts) {
    switch (kind) {
      case 'usbB': port(x,z,16,12,10.8); break;
      case 'miniUSB': port(x,z,8,7.7,3.8); break;
      case 'microUSB': port(x,z,5.4,7.55,2.45); break;
      case 'usbC': port(x,z,7.25,8.9,3.2); break;
      case 'jack': {
        block(x,z,13.2,9.1,10,'#23272b');
        if (!showPortFront) break;
        const front = mmX(x-6.61);
        for (const [r,color] of [[3.3,'#40454a'],[2.65,'#080c0e'],[.68,silver]]) {
          face(p,range(18).map(i=>{
            const angle = i*Math.PI/9;
            return [front-.001*(4-r),top+.48+r/10*Math.cos(angle),mmZ(z)+r/10*Math.sin(angle)];
          }),color);
        }
        break;
      }
      case 'chip':
      case 'dip': {
        const dip = kind === 'dip';
        const across = pins/(dip?2:4);
        for (let i=0;i<across;i++) {
          for (const side of [-1,1]) {
            block(x+(i-(across-1)/2)*(dip?2.54:w/across*.91),z+side*(d/2+.24),dip?.58:.30,1.18,.32,silver);
            if (!dip) block(x+side*(w/2+.24),z+(i-(across-1)/2)*d/across*.91,1.18,.30,.32,silver);
          }
        }
        const chipHeight = dip?3.1:1.15;
        block(x,z,w,d,chipHeight,dark);
        round(x-w/2+1,z-d/2+1,.43,.09,'#555e61',top+chipHeight/10);
        markings.push([name,x,z,top+chipHeight/10+.003,dip?1.6:1.1,'#a3acaa']);
        break;
      }
      case 'button':
        block(x,z,4.3,3.5,1.45,silver);
        round(x,z,1.08,.73,p.profile.family==='Raspberry Pi'?'#e6e9dc':'#35383b',top+.145);
        break;
      case 'cap':
        round(x,z,2.5,3.7,'#454b50');
        round(x,z,2.45,.26,silver,top+.37);
        block(x,z,2.8,.28,.03,'#858e91',top+.396);
        break;
      case 'crystal': block(x,z,4.4,2.5,1.08,silver); break;
      case 'radio':
        block(x,z,w+.6,d+.7,.62,'#32372f');
        block(x,z,w,d,2.25,silver);
        markings.push([name,x,z,top+.227,w<16?1.08:1.32,'#394748']);
        break;
      case 'antenna':
        block(x,z,w,d,.7,'#211f1d');
        for (let i=0;i<4;i++) {
          block(x+i*.85-1.3,z, .23,8.5,.024,'#805c3a',top+.07);
          if(i<3)block(x+i*.85-.875,z+(i%2?-1:1)*4.18,.86,.23,.024,'#805c3a',top+.07);
        }
        break;
      case 'matrix':
        for (let col=0;col<12;col++) for (let r=0;r<8;r++) {
          const px=x+(col-5.5)*1.7,pz=z+(r-3.5)*1.7;
          block(px,pz,1.15,.97,.45,'#d5d2b7');
          block(px,pz,.68,.56,.026,'#8f524d',top+.045);
        }
        break;
      case 'jst':
        block(x,z,5.5,3.2,3.2,'#e4e3d5');
        block(x,z,4,1.5,.06,'#454942',top+.32);
        break;
      case 'led':
      case 'power':
      case 'rgb': {
        const on = kind==='power' || (kind==='led' && level(p,String(profile.led))>0);
        block(x,z,1.7,1.12,.38,silver);
        block(x,z,1.08,1.12,.50,on?(profile.family==='Espressif'?'#ff5145':'#c5fc70'):'#c4ba9a');
        break;
      }
      case 'passive':
        for (let i=0;i<w;i++) {
          const px=x+(i-(w-1)/2)*1.75, pz=z+(i%2)*.8;
          block(px,pz,1.35,.73,.25,silver);
          block(px,pz,.82,.73,.32,i%2?'#494e4f':'#a68d69');
        }
        break;
    }
  }
  paintFaces();

  const title = {
    'Uno R3':[43,18], 'Uno R4 Minima':[47,16], 'Uno R4 WiFi':[40,19],
    'Mega 2560 Rev3':[74,13], 'Leonardo':[47,16], Nano:[32,13.5],
    'Nano Every':[22,13.4], Micro:[26,13.3], 'Raspberry Pi Pico':[36,15.8],
    'Raspberry Pi Pico W':[14,14], 'ESP32-DevKitC V4':[17,24], 'ESP32-S3-DevKitC-1 v1.1':[21,4.5]
  }[p.type];
  markings.push([profile.mark,...title,top+.024,depth>30?2.85:1.62,'#edf1e6']);
  if (depth>30) {
    markings.push(['ARDUINO', title[0], title[1]-3.2, top+.024, 1.45, '#d3ede5']);
    markings.push(['POWER',36,47.1,top+.024,1.45,'#d3ede5']);
    markings.push(['ANALOG IN',57,47.1,top+.024,1.45,'#d3ede5']);
  }
  for (const [text,x,z,y,size,color] of markings) {
    boardText(p,text,mmX(x),y,mmZ(z),size/10,color);
  }
}
