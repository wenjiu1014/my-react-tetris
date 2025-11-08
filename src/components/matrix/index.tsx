import classNames from 'classnames';

import styles from './index.module.scss';
export default function Matrix() {
  const matrix = new Array(20).fill(0).map(() => new Array(10).fill(0));
  return (
    <div className={styles.root}>
      {matrix.map((row, rowIndex) => (
        <p key={rowIndex}>
          {row.map((cell, cellIndex) => (
            <b
              className={classNames({
                c: cell === 1,
                d: cell === 2,
              })}
              key={cellIndex}
            />
          ))}
        </p>
      ))}
    </div>
  );
}
