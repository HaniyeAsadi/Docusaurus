import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode
} from 'react';

import { UNITS, type Unit } from '../config/units';
import { useAuth } from './AuthContext';


interface UnitContextType {
  selectedUnit: Unit | null;
  setSelectedUnit: (unit: Unit | null) => void;
}


const UnitContext = createContext<UnitContextType | null>(null);


export const UnitProvider = ({
  children
}: {
  children: ReactNode
}) => {

  const { user } = useAuth();


  const defaultUnit =
    user?.units?.[0] ?? null;


  // const [selectedUnit, setSelectedUnit] =
  //   useState<Unit | null>(defaultUnit as Unit | null);
  const [selectedUnit, setSelectedUnit] =
    useState<Unit | null>(null);


  useEffect(() => {

    setSelectedUnit(null);
    // if (user?.units?.length) {
    //   setSelectedUnit(user.units[0] as Unit);
    // } else {
    //   setSelectedUnit(null);
    // }

  }, [user]);


  return (
    <UnitContext.Provider
      value={{
        selectedUnit,
        setSelectedUnit
      }}
    >
      {children}
    </UnitContext.Provider>
  );
};



export const useUnit = () => {

  const context = useContext(UnitContext);

  if (!context) {
    throw new Error(
      'useUnit must be used inside UnitProvider'
    );
  }

  return context;
};