import classNames from 'classnames';

import styles from './index.module.scss';

import Matrix from '../components/matrix';

export default function App() {
  return (
    <div className={styles.root}>
      <div className={classNames(styles.rect)}>
        <div className={styles.screen}>
          <div className={styles.panel}>
            <Matrix />
          </div>
        </div>
      </div>
    </div>
  );
}
