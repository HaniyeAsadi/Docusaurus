import {useContextualSearchFilters} from '@docusaurus/theme-common';
import {useAuth} from '@site/src/context/AuthContext';


export function useTypesenseContextualFilters(): string {

  const {locale, tags} =
    useContextualSearchFilters();

  const {user} =
    useAuth();


  const filters:string[] = [
    `language:=${locale}`
  ];


  if (tags.length > 0) {
    filters.push(
      `docusaurus_tag:=[${tags.join(',')}]`
    );
  }


  if (user?.units?.length) {

    const unitFilters =
      user.units
        .map(
          unit => `unit:=${unit}`
        )
        .join(' || ');


    filters.push(
      `(${unitFilters} || unit:!=*)`
    );
  }


  return filters.join(' && ');
}