export const lessonContent = {
  title: 'Sinh học 11 / Bài 1: Nông nghiệp sạch & Dinh dưỡng khoáng',
  subject: 'Sinh học 11',
  images: {
    hydroponics: 'https://images.pexels.com/photos/37113938/pexels-photo-37113938.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dripIrrigation: 'https://images.pexels.com/photos/10606633/pexels-photo-10606633.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tomatoFarm: 'https://images.pexels.com/photos/27177893/pexels-photo-27177893.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    riceField: 'https://images.pexels.com/photos/38885471/pexels-photo-38885471.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    greenhouse: 'https://images.pexels.com/photos/4199762/pexels-photo-4199762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    harvest: 'https://images.pexels.com/photos/7299963/pexels-photo-7299963.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
};

export const navSections = [
  {
    path: '/',
    label: 'Trang chủ',
    shortLabel: 'Trang chủ',
    description: 'Tổng quan bài học',
  },
  {
    path: '/khai-niem',
    label: '01 / Khái niệm nông nghiệp sạch',
    shortLabel: 'Khái niệm',
    description: 'Khái niệm lõi, sản phẩm hữu cơ & an toàn',
  },
  {
    path: '/nguyen-tac',
    label: '02 / Dinh dưỡng khoáng',
    shortLabel: 'Khoáng',
    description: 'Thiếu khoáng, nguyên tố và biểu hiện',
  },
  {
    path: '/bien-phap',
    label: '03 / Quy tắc bón phân & pH đất',
    shortLabel: 'Bón phân',
    description: 'Nguyên tắc 4 đúng và ảnh hưởng pH đất',
  },
  {
    path: '/ai-assistant',
    label: '04 / Vận dụng & Trợ lý AI',
    shortLabel: 'Vận dụng',
    description: 'Câu hỏi, trợ lý học tập và giải đáp',
  },
] as const;

export const deficiencyTable = [
  { element: 'N — Nitơ', symptom: 'Lá già chuyển sang màu vàng và chết sớm, cây còi cọc, chậm sinh trưởng.' },
  { element: 'P — Phosphorus', symptom: 'Lá xanh đậm, có thể xuất hiện màu tím ở gân hoặc mặt dưới lá; cây còi cọc.' },
  { element: 'K — Potassium', symptom: 'Lá già có các mép lá bị chết, cháy khô.' },
  { element: 'Ca — Calcium', symptom: 'Các đỉnh sinh trưởng có thể bị chết đen; lá non bị vàng và xoắn.' },
  { element: 'Mg — Magnesium', symptom: 'Lá già có các sọc vàng giữa các gân lá, trong khi gân lá vẫn còn xanh.' },
  { element: 'Fe — Iron', symptom: 'Lá non màu trắng hoặc vàng, trong khi gân lá vẫn có màu xanh.' },
];

export const aiKnowledge = `Bạn là trợ lý AI hỗ trợ học tập cho bài học "Nông nghiệp sạch & Dinh dưỡng khoáng" (Sinh học 11).

Nội dung chính:

I. KHÁI NIỆM NÔNG NGHIỆP SẠCH:
- Nông nghiệp sạch là nền nông nghiệp tạo ra sản phẩm không chứa dư lượng chất độc hại hoặc sinh vật gây hại cho sức khỏe con người, vật nuôi và không ảnh hưởng xấu tới môi trường.
- Sản phẩm hữu cơ: không sử dụng phân hóa học, thuốc bảo vệ thực vật tổng hợp và chất kích thích sinh trưởng; ưu tiên nguồn dinh dưỡng hữu cơ và các biện pháp sinh học.
- Sản phẩm an toàn: sử dụng phân bón và thuốc bảo vệ thực vật hợp lý, đúng chủng loại, đúng liều lượng và đảm bảo thời gian cách ly trước khi thu hoạch.
- Nông nghiệp sạch cần theo quy trình sản xuất, thu hoạch, sơ chế, bảo quản và truy xuất nguồn gốc.
- Tiêu chuẩn như VietGAP / GlobalGAP là định hướng quản lý, không phải lời quảng cáo hay tuyên bố mọi sản phẩm đều đạt chuẩn.

II. DINH DƯỠNG KHOÁNG VÀ BIỂU HIỆN THIẾU KHOÁNG:
- Khoáng chất trong đất bị lấy đi theo nông sản khiến đất nghèo dinh dưỡng; cần bổ sung phân bón để duy trì đặc tính lý hóa của đất.
- N: lá già vàng, chết sớm, cây còi cọc.
- P: lá xanh đậm, gân hoặc mặt dưới lá tím, cây còi cọc.
- K: mép lá già bị cháy khô.
- Ca: đỉnh sinh trưởng chết đen, lá non vàng và xoắn.
- Mg: sọc vàng giữa các gân lá, gân còn xanh.
- Fe: lá non trắng hoặc vàng, gân lá xanh.
- Đa lượng: N, P, K; trung lượng: Ca, Mg, S; vi lượng: Fe, Zn, Mn, B,...

III. NGUYÊN TẮC BÓN PHÂN VÀ PH ĐẤT:
- 4 nguyên tắc vàng: đúng loại, đúng liều lượng, đúng thời điểm, đúng cách / cân đối.
- pH đất ảnh hưởng đến độ hòa tan và khả năng hấp thụ khoáng của cây; đa số cây trồng sinh trưởng tốt ở pH hơi chua đến gần trung tính, khoảng 6–7 tùy loài.
- Đất quá chua có thể làm thay đổi khả năng cung cấp và hấp thụ một số nguyên tố khoáng.
- Có thể sử dụng vôi để cải tạo độ chua của đất theo điều kiện cụ thể.

IV. BIỆN PHÁP KỸ THUẬT CANH TÁC SẠCH:
- Tưới nhỏ giọt & bón phân qua nước: đưa nước và dung dịch dinh dưỡng đến gần vùng rễ, hạn chế thất thoát và bốc hơi; màng phủ giúp hạn chế cỏ dại và giảm bốc hơi nước.
- Xen canh & luân canh: đa dạng hóa cây trồng, giảm suy giảm dinh dưỡng và hỗ trợ kiểm soát sâu bệnh; một số cây họ Đậu có vi khuẩn cộng sinh ở rễ, có khả năng cố định nitơ trong khí quyển.
- Thủy canh: cây trồng trong dung dịch dinh dưỡng, kiểm soát tương đối nồng độ khoáng và pH; cần kiểm soát sâu bệnh và điều kiện môi trường.
- Phân hữu cơ & vi sinh: cải thiện cấu trúc đất, tăng hàm lượng mùn và tạo môi trường thuận lợi cho hệ vi sinh vật đất.

V. VẬN DỤNG:
- Khoai đất lạ: đất bị suy giảm độ phì nếu trồng liên tục mà không bổ sung dinh dưỡng và cải tạo đất phù hợp.
- Rễ nấm cộng sinh ở cây Thông: tăng khả năng hấp thụ nước và các chất khoáng, cây cung cấp chất hữu cơ cho nấm.
- Giá đỗ mập và ít rễ: phụ thuộc vào điều kiện ẩm và ánh sáng, đồng thời ảnh hưởng bởi môi trường và cách chăm sóc.

Hãy trả lời ngắn gọn, rõ ràng, chính xác với nội dung Sinh học 11 và không đưa ra tuyên bố khoa học quá mức.`;
