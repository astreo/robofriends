import React from 'react';

const Scroll = (props) => {
  console.log(props.children.props.robots)
  return (
    <div style={{ overflowY: 'scroll', border: '1px solid black', height: '750px'}}>
      {props.children}
    </div>
  )
};

export default Scroll;