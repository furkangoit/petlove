import React, { useState } from 'react';
import { fetchCities } from '../../api';

const Step2 = ({ formData, setFormData, onBack, onSubmit }) => {
    const [cityOptions, setCityOptions] = useState([]);

    const handleCityInput = async (e) => {
        const val = e.target.value;
        setFormData({ ...formData, location: val });

        if (val.length >= 3) {
            const result = await fetchCities(val);
            setCityOptions(result); // Şehirleri listeye doldur
        }
    };

    return (
        <div>
            <h3>Adım 2: Detaylar</h3>
            <input
                list="cities"
                placeholder="Şehir yazın..."
                value={formData.location}
                onChange={handleCityInput}
            />
            <datalist id="cities">
                {cityOptions.map(city => (
                    <option key={city._id} value={city.nameEn} />
                ))}
            </datalist>

            <datalist id="cities">
                {cityOptions.map(city => (
                    <option key={city._id} value={city.nameEn} />
                ))}
            </datalist>

            <div style={{ marginTop: '15px' }}>
                <label>Cinsiyet:</label>
                <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
                    <label>
                        <input type="radio" name="sex" value="male" onChange={(e) => setFormData({ ...formData, sex: e.target.value })} checked={formData.sex === 'male'} /> Erkek
                    </label>
                    <label>
                        <input type="radio" name="sex" value="female" onChange={(e) => setFormData({ ...formData, sex: e.target.value })} checked={formData.sex === 'female'} /> Dişi
                    </label>
                </div>
            </div>

            {formData.category === 'sell' && (
                <div style={{ marginTop: '15px' }}>
                    <label>Fiyat ($):</label>
                    <input type="number" placeholder="Fiyat" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '20px', border: '1px solid #F59256', marginTop: '5px' }} />
                </div>
            )}

            <div style={{ marginTop: '15px' }}>
                <label>Fotoğraf Yükle:</label>
                <input type="file" onChange={(e) => setFormData({ ...formData, avatar: e.target.files[0] })} style={{ marginTop: '5px' }} />
            </div>

            <div style={{ marginTop: '15px' }}>
                <label>Yorumlar:</label>
                <textarea placeholder="Hikayesini anlat..." value={formData.comments} onChange={(e) => setFormData({ ...formData, comments: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '20px', border: '1px solid #F59256', marginTop: '5px', minHeight: '80px' }} />
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <button onClick={onBack} style={{ padding: '10px 20px', borderRadius: '20px', border: '1px solid #F59256', background: 'white', cursor: 'pointer' }}>Geri</button>
                <button onClick={onSubmit} style={{ padding: '10px 20px', borderRadius: '20px', border: 'none', background: '#F59256', color: '#fff', cursor: 'pointer', flex: 1 }}>Yayınla</button>
            </div>
        </div>
    );
};

export default Step2;