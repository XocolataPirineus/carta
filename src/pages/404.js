import React from "react"

import IndexPage from "./index"
import Seo from "../components/seo"

// Unknown URLs, including old ones, show the same logo-only page as the home page.
const NotFoundPage = () => <IndexPage />

export const Head = () => <Seo />

export default NotFoundPage
