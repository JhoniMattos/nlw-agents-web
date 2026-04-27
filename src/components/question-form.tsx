import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useCreateQuestion } from "@/http/use-create-question"
import { Field, FieldLabel } from "./ui/field"
import { Textarea } from "./ui/textarea"

// Esquema de validação no mesmo arquivo conforme solicitado
const createQuestionSchema = z.object({
  question: z
    .string()
    .min(1, "Pergunta é obrigatória")
    .min(10, "Pergunta deve ter pelo menos 10 caracteres")
    .max(500, "Pergunta deve ter menos de 500 caracteres"),
})

type CreateQuestionFormData = z.infer<typeof createQuestionSchema>

interface QuestionFormProps {
  roomId: string
}

export function QuestionForm({ roomId }: QuestionFormProps) {
  const { mutateAsync: createQuestion } = useCreateQuestion(roomId)

  const form = useForm<CreateQuestionFormData>({
    resolver: zodResolver(createQuestionSchema),
    defaultValues: {
      question: "",
    },
  })

  const { isSubmitting } = form.formState

  async function handleCreateQuestion(data: CreateQuestionFormData) {
    await createQuestion(data)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fazer uma Pergunta</CardTitle>
        <CardDescription>
          Digite sua pergunta abaixo para receber uma resposta gerada por I.A.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          className="flex flex-col gap-4"
          onSubmit={form.handleSubmit(handleCreateQuestion)}
        >
          <Controller
            control={form.control}
            name="question"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Sua pergunta</FieldLabel>
                <Textarea
                  className="min-h-25"
                  disabled={isSubmitting}
                  placeholder="O que você gostaria de saber?"
                  {...field}
                />
                {fieldState.error && (
                  <p className="text-red-500 text-sm">
                    {fieldState.error.message}
                  </p>
                )}
              </Field>
            )}
          />
          <Button disabled={isSubmitting} type="submit">
            Enviar pergunta
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
