import type { NextPage } from 'next'
import Head from 'next/head'
import { Container, Card, Row, Text } from "@nextui-org/react"
import Header from '../components/Header'


const Home: NextPage = () => {

  return (
    <div>
      <Head>
        <title>Apper:Tú pones las ideas, nosotros la tecnología </title>
        <meta name="Apper" content="Tú pones las ideas, nosotros la tecnología" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header/>
      <Container>
      <Card css={{ $$cardColor: '$colors$primary' }}>
        <Card.Body>
          <Row justify="center" align="center">
            <Text h6 size={15} color="white" css={{ m: 0 }}>
              NextUI gives you the best developer experience with all the features
              you need for building beautiful and modern websites and
              applications.
            </Text>
          </Row>
        </Card.Body>
      </Card>
    </Container>
    </div>
  )
}

export default Home
