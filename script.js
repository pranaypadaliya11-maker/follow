const box = document.getElementById("box"); // your original box
const numBoxes = 10; // total boxes including the original
const boxes = [box];
const positions = [];

// Initialize positions for each box
for (let i = 0; i < numBoxes; i++) {
    if (i > 0) {
        // Clone the original box for additional boxes
        const clone = box.cloneNode(true);
        document.body.appendChild(clone);
        boxes.push(clone);
    }
    positions.push({ x: 0, y: 0 });
}

// Mouse movement - chain effect
document.addEventListener("mousemove", (e) => {
    positions[0].x = e.pageX;
    positions[0].y = e.pageY;

    for (let i = 1; i < boxes.length; i++) {
        positions[i].x += (positions[i - 1].x - positions[i].x) * 0.2;
        positions[i].y += (positions[i - 1].y - positions[i].y) * 0.2;
    }

    boxes.forEach((b, i) => {
        b.style.transform = `translate(${positions[i].x}px, ${positions[i].y}px)`;
    });
});

// Clipboard copy event
document.addEventListener('copy', function(event) {
    event.clipboardData.setData('text/plain', 'copy mat kar mar kheyga');
    event.preventDefault();
});
