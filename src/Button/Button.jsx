
import { Ellipsis } from "lucide-react";
import styles from "./Button.module.scss";
import { getStyle } from "@/shared/lib/getStyle";


export const Button = (props) => {
  const {
    children,
    className,
    color = 'primary',
    circle,
    cta,
    loading,
    ...otherProps
  } = props;

  const mode = {
    [styles.circle]: circle,
    [styles.cta]: cta,
  };

  const additional = [
    className,
    styles[color],
  ];

  return (
        <button        
            className={getStyle(styles.button, mode, additional)} {...otherProps} >
            {!cta ? <div className={styles.underLine} /> : null}
            {loading 
                ? <Ellipsis className={styles.waiting} />
                : children
            }
        </button>
  );
};

