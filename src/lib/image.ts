const MAX_SIZE = 1000; // px
const QUALITY = 0.8;

/**
 * 이미지 파일을 Canvas로 리사이징/압축 후 Base64(JPEG) 문자열로 반환한다.
 * - 긴 쪽 기준 MAX_SIZE px 이하로 축소
 * - JPEG quality 80%
 */
export function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);

      let { width, height } = img;

      // 비율 유지하면서 긴 변을 MAX_SIZE 이하로
      if (width > MAX_SIZE || height > MAX_SIZE) {
        if (width > height) {
          height = Math.round((height * MAX_SIZE) / width);
          width = MAX_SIZE;
        } else {
          width = Math.round((width * MAX_SIZE) / height);
          height = MAX_SIZE;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas context 생성 실패"));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);

      const base64 = canvas.toDataURL("image/jpeg", QUALITY);
      resolve(base64);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("이미지 로드 실패"));
    };

    img.src = url;
  });
}

/**
 * 여러 File을 병렬 압축하여 Base64 배열로 반환
 */
export function compressImages(files: File[]): Promise<string[]> {
  return Promise.all(files.map(compressImage));
}
