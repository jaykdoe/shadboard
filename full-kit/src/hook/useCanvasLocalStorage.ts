// useCanvasLocalStorage.ts

// Function to save canvas data to localStorage
function saveCanvasData(canvasId: string, storageKey: string): void {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    const dataURL = canvas.toDataURL();
    localStorage.setItem(storageKey, dataURL);
}

// Function to load canvas data from localStorage
function loadCanvasData(canvasId: string, storageKey: string): void {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    const context = canvas.getContext('2d');
    const dataURL = localStorage.getItem(storageKey);

    if (dataURL) {
        const img = new Image();
        img.onload = function() {
            if (context) {
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, 0, 0);
            };
        };
        img.src = dataURL;
    }
}

// Example usage
// Save canvas data
saveCanvasData('myCanvas', 'myCanvasData');

// Load canvas data
loadCanvasData('myCanvas', 'myCanvasData');