import React from 'react';

const Step1 = ({ formData, setFormData, onNext }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div>
            <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Adım 1: Temel Bilgiler</h3>

            {/* Kategori Seçimi */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                {['sell', 'lost-found', 'in-good-hands'].map(cat => (
                    <button
                        key={cat}
                        type="button"
                        onClick={() => setFormData({ ...formData, category: cat })}
                        style={{
                            padding: '8px 16px', borderRadius: '40px', border: '2px solid #F59256',
                            background: formData.category === cat ? '#F59256' : 'white',
                            color: formData.category === cat ? 'white' : '#F59256'
                        }}
                    >
                        {cat === 'sell' ? 'Satılık' : cat === 'lost-found' ? 'Kayıp' : 'Sahiplendirme'}
                    </button>
                ))}
            </div>

            <input name="title" placeholder="İlan Başlığı" value={formData.title} onChange={handleChange} style={inputStyle} />
            <input name="name" placeholder="Evcil Hayvan Adı" value={formData.name} onChange={handleChange} style={inputStyle} />
            <input name="birthday" type="date" value={formData.birthday} onChange={handleChange} style={inputStyle} />
            <input name="species" placeholder="Tür (Kedi, Köpek...)" value={formData.species} onChange={handleChange} style={inputStyle} />

            <button onClick={onNext} style={buttonStyle}>Sonraki Adım</button>
        </div>
    );
};

const inputStyle = { width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '20px', border: '1px solid #F59256' };
const buttonStyle = { width: '100%', padding: '12px', borderRadius: '40px', border: 'none', background: '#F59256', color: 'white', fontWeight: 'bold' };

export default Step1;