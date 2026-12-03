import { useId } from 'react';
import type { ReactNode } from 'react';

import { label as labelStyle } from '../../styles/shared.css';
import * as styles from './Field.css';

type FieldProps = {
  label: string;
  children: (id: string) => ReactNode;
};

export const Field = ({ label, children }: FieldProps) => {
  const id = useId();

  return (
    <div className={styles.field}>
      <label className={labelStyle} htmlFor={id}>
        {label}
      </label>
      {children(id)}
    </div>
  );
};
