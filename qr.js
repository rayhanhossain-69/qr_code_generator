const qrText = document.getElementById("qrText");
const qrImage = document.getElementById("qrImage");
const imgBox = document.getElementById("imgBox");
const qrColor = document.getElementById("qrColor");
const bgColor = document.getElementById("bgColor");
const downloadBtn = document.getElementById("downloadBtn");

function generateQR() {
    let data = qrText.value.trim();

    if (data.length > 0) {
        let color = qrColor.value.substring(1);
        let bg = bgColor.value.substring(1);
        
        let apiUrl = `https://api.qrserver.com{encodeURIComponent(data)}&color=${color}&bgcolor=${bg}`;
        
        // এনিমেশন রিসেট করার জন্য ক্লাস রিমুভ করে আবার যোগ করা
        imgBox.classList.remove("show-img");
        
        setTimeout(() => {
            qrImage.src = apiUrl;
            imgBox.classList.add("show-img");
            
            // ডাউনলোড বাটন সক্রিয় করা
            downloadBtn.style.display = "flex";
            downloadBtn.onclick = (e) => {
                e.preventDefault();
                processDownload(apiUrl);
            };
        }, 100);
    } else {
        qrText.style.borderColor = "#ff4757";
        setTimeout(() => { qrText.style.borderColor = "#ddd"; }, 1000);
    }
}

// ডাউনলোড করার জন্য ব্রাউজার ফ্রেন্ডলি ফাংশন
async function processDownload(url) {
    try {
        const response = await fetch(url);
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = "My_QR_Code.png";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    } catch (err) {
        alert("সরাসরি ডাউনলোডে সমস্যা হচ্ছে। ইমেজে রাইট ক্লিক করে Save Image As চাপুন।");
    }
}
