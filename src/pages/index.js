import React from "react"

import Header from "../components/header"
import Seo from "../components/seo"
import "../components/layout.css"

const IndexPage = () => (
  <main
    style={{
      minHeight: `100vh`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
    }}
  >
    <Header siteTitle="Xocolata Pirineus" />
  </main>
)

export const Head = () => <Seo />

export default IndexPage
