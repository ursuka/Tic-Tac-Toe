import Board from "./component/board/Board"
import GroupBtn from "./component/groupBtn/GroupBtn"
import Layout from "./component/layout/Layout"
import { ContextProvider } from "./context/contextProvider"

function App() {
  return (
    <ContextProvider>
      <Layout>
        <Board />
        <GroupBtn />
      </Layout>
    </ContextProvider>
  )
}

export default App
