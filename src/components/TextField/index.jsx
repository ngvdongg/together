import React, {Component} from 'react';

import styles from './style.css';
class TextField extends Component {
  render() {
    const {label, content, Color, FontSize, LineHeight, ClassNameContent} = this.props;
    const hidden = this.props.hidden ? this.props.hidden : false;
    return (
      <div className={styles.textfield}>
        <span className={styles.label}>{label} <b hidden={hidden}>*</b></span>
        <div className={`${styles.content} ${ClassNameContent}`} style={{color: Color, fontSize: FontSize, lineHeight: LineHeight}}>{content}</div>
      </div>
    );
  }
}

export default TextField;
