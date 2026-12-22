const canvas = document.getElementById("gel-background");

if (canvas) {

  const ctx = canvas.getContext("2d");

  let width;
  let height;
  let bands = [];

  const mouse = {
    x: -1000,
    y: -1000
  };

  const laneWidth = 75;
  const bandHeight = 5;
  const bandWidth = 45;
  const interactionRadius = 140;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  }

    function createBands() {
    bands = [];

    // Generate enough lanes for a large screen
    const maxLanes = 40;

    for (let lane = 0; lane < maxLanes; lane++) {

        const x = lane * laneWidth + laneWidth / 2;

        const bandCount = 6 + Math.floor(Math.random() * 20);

        for (let i = 0; i < bandCount; i++) {

        bands.push({
            x: x,
            y: Math.random(),

            width: bandWidth,
            height: bandHeight + Math.random() * 3,

            opacity: 0.03 + Math.random() * 0.08,

            phase: Math.random() * Math.PI * 2,
            speed: 0.0003 + Math.random() * 0.0007,

            offsetY: 0
        });
        }
    }
    }

    function drawBand(band, time) {

    const bandX = band.x;
    const bandY = band.y * height;

    // Skip bands outside the visible viewport
    if (
        bandX + band.width / 2 < 0 ||
        bandX - band.width / 2 > width
    ) {
        return;
    }

    const dx = mouse.x - bandX;
    const dy = mouse.y - bandY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    let targetOffset = 0;

    if (distance < interactionRadius) {
        const strength = 1 - distance / interactionRadius;
        targetOffset = -dy * strength * 0.15;
    }

    band.offsetY += (targetOffset - band.offsetY) * 0.05;

    const pulse =
        0.5 + 0.5 * Math.sin(time * band.speed + band.phase);

    const opacity = band.opacity * (0.3 + 0.7 * pulse);

    ctx.fillStyle = `rgba(20, 75, 45, ${opacity})`;

    ctx.fillRect(
        bandX - band.width / 2,
        bandY + band.offsetY,
        band.width,
        band.height
    );
    }

  function animate(time) {

    ctx.clearRect(0, 0, width, height);

    bands.forEach(band => drawBand(band, time));

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resizeCanvas);

  window.addEventListener("mousemove", event => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  resizeCanvas();
  createBands();
  requestAnimationFrame(animate);
}
