import "./ProgressChart.css";

export default function ProgressChart({ percentage = 0 }) {
  // Halka Ayarları
  const size = 160; // Grafiğin boyutu (px)
  const strokeWidth = 12; // Çizgi kalınlığı
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Doluluk Hesabı (Ters mantık: ne kadar boşluk kalacak?)
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="donut-chart-container">
      <div className="donut-wrapper">
        <svg width={size} height={size} className="donut-svg">
          {/* Gradyan Rengi Tanımlıyoruz (Tatlı Kahve Tonları) */}
          <defs>
            <linearGradient id="sweetGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF8F" />
              <stop offset="100%" stopColor="#C39B7A" />
            </linearGradient>
          </defs>

          {/* 1. Arka Plan Halkası (Silik Gri/Bej) */}
          <circle
            className="donut-bg"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />

          {/* 2. İlerleme Halkası (Dolan Kısım) */}
          <circle
            className="donut-progress"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round" /* Uçları yuvarlatır, tatlı durur */
            stroke="url(#sweetGradient)" /* Yukarıdaki gradyanı kullanır */
          />
          
          {/* Ortadaki Yazı */}
          <text
            x="50%"
            y="50%"
            dy="0.3em"
            textAnchor="middle"
            className="donut-text"
          >
            {percentage}%
          </text>
        </svg>
        <p className="donut-label">Daily Success</p>
      </div>
    </div>
  );
}