import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { useCreateRoom } from "@/http/use-create-room"
import { Button } from "./ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Field, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"

const createRoomSchema = z.object({
  name: z.string().min(3, "O nome da sala deve conter pelo menos 3 caracteres"),
  description: z.string().min(1, "Descrição obrigatória"),
})

type CreateRoomFormData = z.infer<typeof createRoomSchema>

export function CreateRoomForm() {
  const { mutateAsync: createRoom } = useCreateRoom()

  const createRoomForm = useForm<CreateRoomFormData>({
    resolver: zodResolver(createRoomSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  })

  async function handleCreateRoom({ name, description }: CreateRoomFormData) {
    await createRoom({ name, description })

    createRoomForm.reset()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Criar sala</CardTitle>
        <CardDescription>
          Crie uma nova sala para começar a fazer perguntas e receber respostas
          da I.A
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          className="flex flex-col gap-4"
          onSubmit={createRoomForm.handleSubmit(handleCreateRoom)}
        >
          <Controller
            control={createRoomForm.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Nome da sala</FieldLabel>
                <Input placeholder="Digite o nome da sala" {...field} />
                {fieldState.error && (
                  <p className="text-red-500 text-sm">
                    {fieldState.error.message}
                  </p>
                )}
              </Field>
            )}
          />

          <Controller
            control={createRoomForm.control}
            name="description"
            render={({ field }) => (
              <Field>
                <FieldLabel>Descrição</FieldLabel>
                <Textarea {...field} />
              </Field>
            )}
          />

          <Button className="w-full" type="submit">
            Criar sala
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
