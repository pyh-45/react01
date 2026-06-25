import React from 'react'

const Step03 = () => {
    //return밖에서는 기존 방식대로
    const handleClick = () => alert('버튼을 클릭함');
    return (
    <>
      <button onClick={()=>alert('버튼을 클릭햇습니다.')}>클릭</button>
      <button onClick={handleClick}>클릭</button>
    </>
  )
}

export default Step03