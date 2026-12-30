import styles from './projects.module.css';

const mainNodesEn = [
  { key: 'pv', title: 'PV Array', spec: '600W · 55V · Bifacial' },
  { key: 'dc', title: 'DC Protection', spec: '63A 2P DC MCB + DC SPD' },
  { key: 'inv', title: 'Hybrid / Off-Grid Inverters', spec: '12kVA 3Φ · 8kVA 1Φ · 5kVA 1Φ' },
  { key: 'ac', title: 'AC Protection', spec: '63A AC MCB + AC SPD' },
  { key: 'ats', title: 'Automatic Changeover', spec: '1Φ + 3Φ · inverter-compatible' },
  { key: 'db', title: 'Distribution', spec: '12-way / 18-way DB → loads' },
];

const mainNodesRu = [
  { key: 'pv', title: 'Массив фотомодулей', spec: '600 Вт · 55 В · двусторонние' },
  { key: 'dc', title: 'Защита цепей постоянного тока', spec: 'Автомат 63 А, 2P и УЗИП постоянного тока' },
  { key: 'inv', title: 'Гибридные и автономные инверторы', spec: '12 кВА, 3 фазы · 8 кВА, 1 фаза · 5 кВА, 1 фаза' },
  { key: 'ac', title: 'Защита цепей переменного тока', spec: 'Автомат 63 А и УЗИП переменного тока' },
  { key: 'ats', title: 'Автоматическое переключение', spec: '1 и 3 фазы · совместимость с инвертором' },
  { key: 'db', title: 'Распределение', spec: 'Щит на 12 или 18 модулей → нагрузки' },
];

export default function SystemArchitecture({ ru = false }: { ru?: boolean }) {
  const mainNodes = ru ? mainNodesRu : mainNodesEn;
  return (
    <div className={styles.architectureWrap} aria-label={ru ? "Принципиальная структура питания и защиты в проекте" : "Conceptual project power and protection architecture"}>
      <div className={styles.architectureMain}>
        {mainNodes.map((node, index) => (
          <div className={styles.archStep} key={node.key}>
            <div className={styles.archNode}>
              <span className={styles.archIndex}>{String(index + 1).padStart(2, '0')}</span>
              <strong>{node.title}</strong>
              <small>{node.spec}</small>
            </div>
            {index < mainNodes.length - 1 ? <span className={styles.archArrow} aria-hidden="true">→</span> : null}
          </div>
        ))}
      </div>
      <div className={styles.batteryBranch}>
        <span className={styles.branchLine} aria-hidden="true" />
        <div className={styles.batteryNode}>
          <span className={styles.archIndex}>BESS</span>
          <strong>{ru ? "Литиевая батарея 48 В, 200 А·ч" : "48V / 200Ah Lithium Battery"}</strong>
          <small>{ru ? "Полезная энергоёмкость от 9,6 кВт·ч · предохранитель на 250 А · шина на 300 А · кабели и стеллажи для батарей" : "≥9.6kWh usable · 250A battery fuse · 300A bus bar · battery cables / racking"}</small>
        </div>
        <p>{ru ? "Накопитель связан с секцией гибридных и автономных инверторов. Точную схему подключения предстоит подтвердить в окончательном проекте." : "Battery storage interfaces with the hybrid / off-grid inverter section; exact connection topology is to be confirmed by the final system design."}</p>
      </div>
    </div>
  );
}
