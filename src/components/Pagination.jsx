// src/components/Pagination.jsx
const Pagination = ({ current, total, onPageChange }) => {
  if (total <= 1) return null; // Döküman kuralı: 1 sayfa varsa gizle

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', margin: '40px 0' }}>
      <button disabled={current === 1} onClick={() => onPageChange(1)}> {"<<"} </button>
      <button disabled={current === 1} onClick={() => onPageChange(current - 1)}> {"<"} </button>

      {/* Sayfa numaraları buraya gelecek (Dinamik döngü ile) */}
      <span style={{ padding: '8px 15px', background: '#F59256', color: 'white', borderRadius: '50%' }}>
        {current}
      </span>

      <button disabled={current === total} onClick={() => onPageChange(current + 1)}> {">"} </button>
      <button disabled={current === total} onClick={() => onPageChange(total)}> {">>"} </button>
    </div>
  );
};

export default Pagination;