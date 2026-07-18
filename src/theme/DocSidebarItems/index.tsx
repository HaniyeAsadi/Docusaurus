import React from 'react';
import DocSidebarItems from '@theme-original/DocSidebarItems';
import { useAuth } from '../../context/AuthContext';
import { canAccessDoc } from '../../utils/docPermission';
import { useUnit } from '../../context/UnitContext';
import { canAccessUnit } from '../../utils/unitPermission';
import { DOC_UNITS } from '../../config/docUnits';
import { Unit } from '@site/src/config/units';


function filterItems(
  items: any[],
  user: any,
  selectedUnit: Unit | null
): any[] {

  return items
    .filter((item) => {

      // category
      if (item.items) {
        return true;
      }


      // item های بدون لینک
      if (!item.href) {
        return true;
      }


      const docId =
        item.href
          .split('/')
          .filter(Boolean)
          .pop() ?? '';


      if (!docId) {
        return true;
      }


      // کنترل دسترسی role/user
      const hasRoleAccess =
        canAccessDoc(
          user,
          docId
        );


      if (!hasRoleAccess) {
        return false;
      }


      // کنترل دسترسی unit
      const docUnit =
        DOC_UNITS[docId];


      const hasUnitAccess =
        canAccessUnit(
          docUnit,
          selectedUnit
        );


      return hasUnitAccess;

    })
    .map((item) => {

      if (item.items) {

        return {
          ...item,

          items: filterItems(
            item.items,
            user,
            selectedUnit
          ),
        };

      }


      return item;

    });
}



export default function DocSidebarItemsWrapper(
  props: any
) {

  const { user } = useAuth();

  const {
    selectedUnit
  } = useUnit();


  const filteredItems =
    filterItems(
      props.items,
      user,
      selectedUnit
    );


  return (
    <DocSidebarItems
      {...props}
      items={filteredItems}
    />
  );
}