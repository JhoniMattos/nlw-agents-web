import { useParams, Navigate } from "react-router-dom"

type Roomparams = {
  roomId: string
}

export function Room() {
  const params = useParams<Roomparams>()

  if (!params.roomId) {
    return <Navigate replace to="/" />
  }

  return <div>Room Details {JSON.stringify(params)}</div>
}
