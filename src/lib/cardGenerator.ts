export const generateCardImage = async (
  imageUrl: string,
  userName: string,
  fontFamily: string = "Inter",
  textColor: string = "#FFFFFF"
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    
    if (!ctx) {
      reject(new Error("Could not get canvas context"));
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    
    img.onload = () => {
 
      const width = 800;
      const height = 1000;
      canvas.width = width;
      canvas.height = height;

      ctx.drawImage(img, 0, 0, width, height);

     
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, width, height);


      const drawTextWithOutline = (
        text: string,
        x: number,
        y: number,
        fontSize: number
      ) => {
        ctx.font = `bold ${fontSize}px "${fontFamily}", system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

       
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = fontSize * 0.15;
        ctx.lineJoin = "round";
        ctx.strokeText(text, x, y);


        ctx.fillStyle = textColor;
        ctx.fillText(text, x, y);
      };

  
      drawTextWithOutline("THANK YOU", width / 2, height * 0.15, 80);

    
      drawTextWithOutline(userName.toUpperCase(), width / 2, height * 0.88, 70);

 
      resolve(canvas.toDataURL("image/png"));
    };

    img.onerror = () => {
      reject(new Error("Failed to load image"));
    };

    img.src = imageUrl;
  });
};

export const downloadImage = (dataUrl: string, fileName: string = "thank-you-card.png") => {
  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  link.click();
};
