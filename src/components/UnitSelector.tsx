import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useUnit } from '../context/UnitContext';
import {
  UNIT_LABELS,
  type Unit
} from '../config/units';


export default function UnitSelector() {

  const { user } = useAuth();

  const {
    selectedUnit,
    setSelectedUnit
  } = useUnit();


  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {

    const value = e.target.value;

    if (!value) {
      setSelectedUnit(null);
      return;
    }

    setSelectedUnit(value as Unit);
  };

  if (!user || !user.units?.length) {
    return null;
  }


  return (
    <div
      className="navbar__item"
      style={{
        display: 'flex',
        alignItems: 'center',
      }}
    >

      <select
        value={selectedUnit ?? ''}
        onChange={handleChange}
        style={{
          padding: '6px 12px',
          borderRadius: '8px',
          border: '1px solid #ddd',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        <option value="">
          همه واحدها
        </option>

        {user.units.map((unit) => (

          <option
            key={unit}
            value={unit}
          >
            {UNIT_LABELS[unit]}
          </option>

        ))}

      </select>

    </div>
  );
}