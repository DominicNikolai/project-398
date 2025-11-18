

window.addEventListener("load",function() {

  let canv, ctx;
  let maxx, maxy;

  const coca = 40; // length of square side
  const rayon = coca / 2;
  const epTrait = 3; // line width
  let nbx, nby; // nb de carrés horiz. / vert.

  let coulFond;
  let coulTrait;

// pour éviter de toujours écrire Math.
  const mrandom = Math.random;
  const mfloor = Math.floor;
  const mceil = Math.ceil;
  const mround = Math.round;
  const mabs = Math.abs;
  const mmin = Math.min;
  const mmax = Math.max;

  const mPI = Math.PI;
  const mPIS2 = Math.PI / 2;
  const m2PI = Math.PI * 2;
  const msin = Math.sin;
  const mcos = Math.cos;
  const matan2 = Math.atan2;

  const mhypot = Math.hypot;
  const msqrt = Math.sqrt;

// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function startOver() {

  let hue1, hue2;

// random colors
  hue1 = alea(0,360);
  hue2 = (hue1 + alea (60,300)) % 360;

  coulTrait = `hsl(${hue1}, 100%, 60%)`;
  coulFond = `hsl(${hue2}, 100%, 10%)`;

  maxx = window.innerWidth - 8;
  maxy = window.innerHeight - 8;

  nbx = mceil(maxx / coca);
  nby = mceil(maxy / coca);

  canv.style.left = ((window.innerWidth ) - maxx) / 2 + 'px';
  canv.style.top = ((window.innerHeight ) - maxy) / 2 + 'px';

  canv.width = maxx;
  canv.height = maxy;

  ctx.clearRect(0,0,maxx,maxy);

  ctx.linecap = 'round';
  ctx.strokeStyle = coulTrait;
  ctx.lineWidth = epTrait;

  for (let ky = 0; ky < nby ; ++ky) {
    for (let kx = 0; kx < nbx ; ++kx) {
      ctx.beginPath();
      if (alea(0,1) > 0.5) {
        ctx.arc (kx * coca, ky * coca, rayon, 0, mPIS2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc ((kx + 1) * coca, (ky + 1) * coca, rayon, -mPI,-mPIS2);
      } else {
        ctx.arc ((kx + 1) * coca, ky * coca, rayon, mPIS2, mPI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc (kx * coca, (ky + 1) * coca, rayon, -mPIS2, 0);
      }
      ctx.stroke();
    } // for kx
  } // for ky

} // startOver

// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
function alea (mini,maxi,entier) {
// entrée : mini et maxi nombres, avec maxi > mini (non vérifié)
// rend un nombre théoriquement entre mini inclus et maxi exclus
// si 'entier' absent ou == false :
//   rend un flottant
// si 'entier' == true
//   mini et maxi doivent être des entiers
//   la valeur rendue est entière
  let x=mini + mrandom() * (maxi-mini);
  if (entier) return mfloor(x);
  return x;
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
// start of execution

  {
    document.body.style.backgroundColor = coulFond;
    canv= document.createElement('canvas');
    canv.style.position="absolute";
    canv.addEventListener('click',startOver);
    document.body.appendChild(canv);
    ctx=canv.getContext('2d');
  } // création CANVAS

  startOver();
  window.addEventListener('resize',startOver);

}); // window load listener
