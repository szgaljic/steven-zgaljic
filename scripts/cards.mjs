import {createCanvas, GlobalFonts, loadImage} from '@napi-rs/canvas';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';

// Use the local typefaces and illustrations for share images. No network calls at build time.
for (const [family, file] of Object.entries({
  Display:'Fraunces_400Regular', SansBold:'DMSans_700Bold', MonoLabel:'DMMono_400Regular'
})) {
  if (!GlobalFonts.register(readFileSync('assets/fonts/' + file + '.woff'), family)) {
    throw new Error('Unable to load ' + file);
  }
}

function wrap(ctx, title) {
  for (let size=70; size>=30; size-=2) {
    ctx.font = size + 'px Display';
    const lines = [];
    let current = '';
    for (const word of title.split(' ')) {
      const next = current ? current + ' ' + word : word;
      if (current && ctx.measureText(next).width > 616) {
        lines.push(current);
        current = word;
      } else current = next;
    }
    lines.push(current);
    if (lines.length*size*1.07 < 322 && lines.every(l=>ctx.measureText(l).width <= 616)) {
      return {lines, size};
    }
  }
  throw new Error('Shorten the share headline for ' + title);
}

export async function makeCard({title,topic,artwork,card}) {
  const canvas = createCanvas(1200,630);
  const ctx = canvas.getContext('2d');
  const ink='#101925', blue='#0f62fe';
  ctx.fillStyle = 'white';
  ctx.fillRect(0,0,1200,630);
  ctx.fillStyle = ink;
  ctx.font='52px Display';
  ctx.fillText('SZ',62,85);
  ctx.fillStyle=blue;
  ctx.fillText('.',62+ctx.measureText('SZ').width,85);
  ctx.font='21px MonoLabel';
  ctx.textAlign='right';
  ctx.fillText(topic.toUpperCase(),1138,80,865);
  ctx.textAlign='left';
  ctx.fillStyle='#c5d0df';
  for (const y of [113,510]) ctx.fillRect(62,y,1076,1.5);
  const picture=await loadImage('.'+artwork);
  const scale=Math.min(480/picture.width,370/picture.height);
  const w=picture.width*scale, h=picture.height*scale;
  ctx.drawImage(picture,925-w/2,312-h/2,w,h);
  const {lines,size}=wrap(ctx,title);
  ctx.fillStyle=ink;
  const start=312-(lines.length-1)*size*.535+size*.31;
  lines.forEach((line,i)=>ctx.fillText(line,60,start+i*size*1.07));
  ctx.font='bold 28px SansBold';
  ctx.fillText('Steven Zgaljic',62,579);
  ctx.font='21px MonoLabel';
  ctx.fillStyle='#46576c';
  ctx.textAlign='right';
  ctx.fillText('stevenzgaljic.com',1138,579);
  mkdirSync('dist/assets/cards',{recursive:true});
  writeFileSync('dist'+card,canvas.toBuffer('image/png'));
}
