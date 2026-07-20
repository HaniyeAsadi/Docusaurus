import React, {type ReactNode} from 'react';
import SearchBar from '@theme-original/SearchBar';
import type SearchBarType from '@theme/SearchBar';
import type {WrapperProps} from '@docusaurus/types';

import {useAuth} from '@site/src/context/AuthContext';


type Props = WrapperProps<typeof SearchBarType>;


export default function SearchBarWrapper(props: Props): ReactNode {

  const {user} = useAuth();

  const unitFilter =
    user?.units?.length
      ? user.units
          .map(unit => `unit:=${unit}`)
          .join(' || ')
      : '';


  console.log(
    'SEARCH UNIT FILTER:',
    unitFilter
  );


  return (
    <SearchBar
      {...props}
    />
  );
}