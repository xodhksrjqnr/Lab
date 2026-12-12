function convertImage() {
    const file = document.getElementById("fileInput").files[0];

    if (!file) {
        alert("파일을 선택해주세요.");
        return;
    }

    const image = new Image();
    const reader = new FileReader();

    reader.onload = function(e) {
        image.src = e.target.result;
    };

    image.onload = function() {
        const canvas = document.createElement("canvas");

        canvas.width = image.width;
        canvas.height = image.height;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(image, 0, 0);

        canvas.toBlob(function(blob) {
            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "converted.png";
            a.click();

            URL.revokeObjectURL(url);
        }, "image/png");
    };

    reader.readAsDataURL(file);
}