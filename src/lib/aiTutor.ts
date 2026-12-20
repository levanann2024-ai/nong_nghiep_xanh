export function generateAnswer(question: string): string {
  const q = question.toLowerCase();

  if (q.includes('khái niệm') || q.includes('nông nghiệp sạch là gì') || (q.includes('là gì') && q.includes('sạch'))) {
    return 'Nông nghiệp sạch là nền nông nghiệp tạo ra sản phẩm không chứa dư lượng chất độc hại hoặc sinh vật gây hại cho sức khỏe con người, vật nuôi và không ảnh hưởng xấu tới môi trường. Sản phẩm được chia thành hai hướng chính: sản phẩm hữu cơ và sản phẩm an toàn.';
  }

  if (q.includes('hữu cơ')) {
    return 'Sản phẩm hữu cơ không sử dụng phân hóa học, thuốc bảo vệ thực vật tổng hợp và chất kích thích sinh trưởng; ưu tiên nguồn dinh dưỡng hữu cơ và các biện pháp sinh học.';
  }

  if (q.includes('an toàn')) {
    return 'Sản phẩm an toàn sử dụng phân bón và thuốc bảo vệ thực vật hợp lý, đúng chủng loại, đúng liều lượng và đảm bảo thời gian cách ly trước khi thu hoạch.';
  }

  if (q.includes('4 đúng') || q.includes('4-dung') || q.includes('bốn đúng') || q.includes('đúng loại') || q.includes('đúng liều lượng')) {
    return 'Nguyên tắc bón phân gồm 4 yếu tố quan trọng: đúng loại, đúng liều lượng, đúng thời điểm và đúng cách/cân đối. Khi bón phân, cần đảm bảo cây nhận đủ dinh dưỡng nhưng không thừa, để tránh giảm chất lượng và gây ô nhiễm.';
  }

  if (q.includes('nguyên tắc') || q.includes('bón phân') || q.includes('cần bón')) {
    return 'Khi bón phân cần lưu ý: bón đúng loại phân, đúng liều lượng, đúng thời điểm, đúng cách và cân đối các nguyên tố khoáng. Điều này giúp cây hấp thụ hiệu quả và bảo vệ môi trường.';
  }

  if (q.includes('vì sao') || q.includes('tại sao')) {
    return 'Khoáng chất trong đất bị lấy đi theo nông sản nên cần bổ sung phân bón để duy trì độ phì của đất. Cây cần khoáng để sinh trưởng, nhưng dinh dưỡng không phải càng nhiều càng tốt, mà phải phù hợp với nhu cầu của cây.';
  }

  if (q.includes('độ ph') || q.includes('ph đất')) {
    return 'pH đất ảnh hưởng đến độ hòa tan và khả năng hấp thụ khoáng của cây. Đa số cây trồng phát triển tốt ở môi trường hơi chua đến gần trung tính, khoảng pH 6–7 tùy loài.';
  }

  if (q.includes('nitơ') || q.includes('đạm') || q.includes('n —') || q.includes('n ')) {
    return 'Thiếu nitơ (N): lá già chuyển sang màu vàng và chết sớm, cây còi cọc, chậm sinh trưởng.';
  }

  if (q.includes('phosphorus') || q.includes('lân') || q.includes('p —') || q.includes('phốt pho')) {
    return 'Thiếu Phosphorus (P): lá xanh đậm, có thể xuất hiện màu tím ở gân hoặc mặt dưới lá; cây còi cọc.';
  }

  if (q.includes('potassium') || q.includes('kali') || q.includes('k —')) {
    return 'Thiếu Potassium (K): lá già có mép lá bị chết, cháy khô.';
  }

  if (q.includes('calcium') || q.includes('canxi') || q.includes('ca —')) {
    return 'Thiếu Calcium (Ca): các đỉnh sinh trưởng có thể bị chết đen; lá non bị vàng và xoắn.';
  }

  if (q.includes('magnesium') || q.includes('magie') || q.includes('mg —')) {
    return 'Thiếu Magnesium (Mg): lá già có các sọc vàng giữa các gân lá, trong khi gân lá vẫn còn xanh.';
  }

  if (q.includes('iron') || q.includes('sắt') || q.includes('fe —')) {
    return 'Thiếu Iron (Fe): lá non màu trắng hoặc vàng, trong khi gân lá vẫn có màu xanh.';
  }

  if (q.includes('thiếu') || q.includes('lá vàng') || q.includes('lá úa')) {
    return 'Các triệu chứng thiếu khoáng thường gắn với tuổi lá và vị trí trên cây: lá già vàng, còi cọc -> thiếu N; lá tăng màu tím ở gân -> thiếu P; mép lá cháy khô -> thiếu K; đỉnh sinh trưởng chết đen -> thiếu Ca; sọc vàng giữa gân -> thiếu Mg; lá non trắng/vàng -> thiếu Fe.';
  }

  if (q.includes('nhỏ giọt') || q.includes('tưới nhỏ')) {
    return 'Tưới nhỏ giọt và bón phân qua nước giúp đưa nước và dung dịch dinh dưỡng đến gần vùng rễ, hạn chế thất thoát và bốc hơi. Màng phủ có thể giúp hạn chế cỏ dại và giảm mất nước.';
  }

  if (q.includes('xen canh') || q.includes('luân canh')) {
    return 'Xen canh và luân canh làm đa dạng hóa hệ thống cây trồng, hạn chế suy giảm dinh dưỡng và hỗ trợ kiểm soát một số sinh vật gây hại. Một số cây họ Đậu có khả năng cố định nitơ nhờ vi khuẩn cộng sinh ở rễ.';
  }

  if (q.includes('thủy canh') || q.includes('thuỷ canh')) {
    return 'Thủy canh là cách trồng cây trong dung dịch dinh dưỡng, giúp kiểm soát tương đối chính xác nồng độ khoáng và pH của môi trường rễ. Tuy nhiên vẫn cần kiểm soát sâu bệnh và điều kiện môi trường.';
  }

  if (q.includes('biện pháp') || q.includes('kĩ thuật') || q.includes('ky thuat')) {
    return 'Các biện pháp kỹ thuật quan trọng gồm: tưới nhỏ giọt, xen canh và luân canh, thủy canh, và bổ sung phân hữu cơ/vi sinh để cải thiện đất.';
  }

  if (q.includes('chào') || q.includes('hello') || q.includes('hi') || q.includes('xin chào')) {
    return 'Xin chào! Em là Trợ lý Nông nghiệp Xanh, hỗ trợ học tập về Nông nghiệp sạch và Dinh dưỡng khoáng. Em có thể giải thích khái niệm, triệu chứng thiếu khoáng, pH đất, nguyên tắc bón phân và các biện pháp kỹ thuật canh tác.';
  }

  return 'Em có thể giải thích khái niệm nông nghiệp sạch, vai trò của N, P, K, biểu hiện thiếu khoáng, nguyên tắc bón phân, pH đất và các biện pháp kỹ thuật canh tác. Hãy thử hỏi theo một trong các chủ đề này nhé!';
}
