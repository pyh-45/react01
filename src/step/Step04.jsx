import React from 'react'

const Step04 = (props) => {
    //props : 컴포넌트에 전달되는 데이터 : 오브젝트 형태로 전달
    //부모 컴포넌트의 값을 자식 컴포넌트에 전달할때
    //일반변수, 문자, 숫자, 함수도 전송 가능
  return (
    <>
      <div>{props.title}</div>
      <div>{props.content}</div>
      <div>{props.name}</div>
    </>
  )
}

export default Step04