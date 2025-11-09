import React, { useContext, useEffect, useState } from 'react'
import Header from './components/Header'
import NotesApp from './components/NotesApp'
import CreateModal from './components/CreateNote'
import { GlobalContext } from './globalContext/GlobalState'
import Toast from './components/Toast'

function App() {

  const { showModal, showToast } = useContext(GlobalContext);

  return (
    <React.Fragment>
      <Header />
      <NotesApp />
      {
        showModal && <CreateModal />
      }
      {
        showToast && <Toast />
      }

    </React.Fragment>
  )
}

export default App