import React from 'react';
import { CategoryLabel } from './AddNoticeForm.styled';

const CategorySelector = ({ selected, onChange }) => {
    const options = [
        { id: 'sell', label: 'Satılık' },
        { id: 'lost-found', label: 'Kayıp/Buluntu' },
        { id: 'in-good-hands', label: 'Sahiplendirme' }
    ];

    return (
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '30px' }}>
            {options.map(opt => (
                <CategoryLabel key={opt.id} $active={selected === opt.id}>
                    <input
                        type="radio"
                        name="category"
                        onChange={() => onChange(opt.id)}
                        checked={selected === opt.id}
                    />
                    {opt.label}
                </CategoryLabel>
            ))}
        </div>
    );
};

export default CategorySelector;