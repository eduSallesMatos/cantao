import styled from 'styled-components'

const TituloCentral = styled.p`
  font-size: 25px;
  text-align: center;
`

function Home() {
  return (
    <section>
      <TituloCentral>Cantao</TituloCentral>
    </section>
  )
}

export default Home