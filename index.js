const isAcrtive = true;
const currentDate = document.querySelector("#date");

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function start() {
    while(isAcrtive) {
    currentDate.textContent = `Page Opened: ${new Date().toLocaleDateString("en-US")}`;
    await sleep (5*60*1000);
   }
}
start();