import {
  ArrowRight,
  BadgeCheck,
  Camera,
  Leaf,
  ShieldCheck,
  Sprout,
  Tractor,
  UsersRound,
  Warehouse,
  TrendingUp,
  Clock3,
} from 'lucide-react';

const definitions = [
  {
    number: '01',
    title: 'Sản phẩm hữu cơ',
    text: 'Được sản xuất theo tiêu chuẩn hữu cơ, hạn chế hoặc không sử dụng các đầu vào tổng hợp bị cấm theo tiêu chuẩn áp dụng; chú trọng biện pháp sinh học và quản lý đất.',
    icon: Leaf,
  },
  {
    number: '02',
    title: 'Sản phẩm an toàn',
    text: 'Được sản xuất, sử dụng phân bón và thuốc bảo vệ thực vật theo hướng dẫn, bảo đảm giới hạn dư lượng và thời gian cách ly theo quy định.',
    icon: ShieldCheck,
  },
];

const steps = [
  { number: '01', title: 'Sản xuất', text: 'Giám sát phân & thuốc BVTV', icon: Sprout },
  { number: '02', title: 'Thu hoạch', text: 'Đảm bảo đủ thời gian cách ly', icon: Clock3 },
  { number: '03', title: 'Sơ chế & bảo quản', text: 'Rửa sạch & phân loại chuẩn', icon: Warehouse },
  { number: '04', title: 'Phân phối', text: 'Vận chuyển an toàn', icon: Tractor },
  { number: '05', title: 'Truy xuất nguồn gốc', text: 'Mã QR & minh bạch dữ liệu', icon: BadgeCheck },
];

const benefits = [
  { number: '01', title: 'Canh tác không hợp lý', icon: Sprout },
  { number: '02', title: 'Dư lượng và ô nhiễm', icon: Camera },
  { number: '03', title: 'Ảnh hưởng sức khỏe', icon: ShieldCheck },
  { number: '04', title: 'Tác động đất, nước, hệ sinh thái', icon: Leaf },
  { number: '05', title: 'Sản xuất sạch', icon: Sprout },
];

const bottomBenefits = [
  { number: '01', title: 'Cung cấp thực phẩm an toàn', icon: Sprout },
  { number: '02', title: 'Bảo vệ sức khỏe', icon: ShieldCheck },
  { number: '03', title: 'Hạn chế ô nhiễm', icon: UsersRound },
  { number: '04', title: 'Hướng tới sản xuất bền vững', icon: TrendingUp },
];

export default function KhaiNiemPage() {
  return (
    <article className="clean-agriculture-page overflow-hidden rounded-sm">
      <section className="clean-hero">
        <div className="clean-hero-copy">
          <p className="clean-kicker">— 01 / KHÁI NIỆM (0)</p>
          <h2>
            Nông nghiệp sạch
            <em>là gì?</em>
          </h2>
          <p className="clean-intro">
            Nông nghiệp sạch là nền nông nghiệp tạo ra sản phẩm không chứa dư lượng chất độc hại
            hoặc sinh vật gây hại cho sức khỏe con người, vật nuôi, đồng thời không ảnh hưởng xấu
            tới môi trường.
          </p>
          <p className="clean-callout">
            Sản xuất an toàn cần được bảo đảm xuyên suốt từ đồng ruộng đến người tiêu dùng.
          </p>
        </div>

        <div className="clean-definition-grid">
          {definitions.map(({ number, title, text, icon: Icon }) => (
            <section className="clean-definition-card" key={number}>
              <div className="clean-card-heading">
                <span className="clean-card-icon"><Icon size={18} strokeWidth={1.8} /></span>
                <div>
                  <p>HƯỚNG SẢN PHẨM {number}</p>
                  <h3>{title}</h3>
                </div>
              </div>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="clean-section clean-process">
        <p className="clean-kicker">CHUỖI KIỂM SOÁT</p>
        <div className="clean-section-heading">
          <h2>Từ sản xuất đến truy xuất nguồn gốc</h2>
          <p>An toàn cần được duy trì xuyên suốt quy trình, không chỉ ở một công đoạn riêng lẻ.</p>
        </div>
        <div className="clean-step-grid">
          {steps.map(({ number, title, text, icon: Icon }) => (
            <div className="clean-step" key={number}>
              <div className="clean-step-title">
                <span className="clean-step-number">{number}</span>
                <span className="clean-step-icon"><Icon size={16} strokeWidth={2} /></span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              {number !== '05' && <ArrowRight className="clean-step-arrow" size={17} />}
            </div>
          ))}
        </div>
      </section>

      <section className="clean-section clean-benefits">
        <div className="clean-benefits-copy">
          <p className="clean-kicker">VÌ SAO CẦN NÔNG NGHIỆP SẠCH?</p>
          <h2>Một lựa chọn bắt đầu từ môi liên hệ.</h2>
          <div className="clean-benefit-grid">
            {benefits.map(({ number, title, icon: Icon }) => (
              <div className="clean-benefit-card" key={number}>
                <strong>{number}</strong>
                <span className="clean-benefit-icon"><Icon size={16} strokeWidth={2} /></span>
                <h3>{title}</h3>
              </div>
            ))}
          </div>
        </div>
        <div className="clean-benefits-image">
          <img
            src="https://images.pexels.com/photos/4199762/pexels-photo-4199762.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt="Khu nhà kính trồng cây"
          />
          <p>Thực phẩm an toàn bắt đầu từ quy trình được kiểm soát.</p>
        </div>
      </section>

      <section className="clean-bottom-grid" aria-label="Lợi ích nông nghiệp sạch">
        {bottomBenefits.map(({ number, title, icon: Icon }) => (
          <div key={number}>
            <div className="clean-bottom-heading">
              <strong>{number}</strong>
              <span className="clean-bottom-icon"><Icon size={15} strokeWidth={2} /></span>
            </div>
            <h3>{title}</h3>
          </div>
        ))}
      </section>
    </article>
  );
}
