import { Button, Card, Form, Input, Steps, Typography } from 'antd'
import { useForgotPasswordFlow } from '../hooks/useForgotPasswordFlow'
import { AuthLink } from '../../../components/AuthLink'
import logo from '../../../assets/logo.png'
import '../Auth.css'

export function ForgotPasswordComponent() {
  const {
      currentStep,
      email,
      setCurrentStep,
      requestResetCode,
      validateCode,
      resetPassword,
      isRequesting,
      isValidating,
      isResetting
  } = useForgotPasswordFlow()

  return (
    <div className="auth-page-container">
      <Card className="auth-card" 
        style={{ maxWidth: 460 }}
        styles={{ body: { padding: '40px 32px' } }}
      >
        <div className="auth-logo-header">
          <img src={logo} alt="IF Logo" className="auth-logo-image" />
          <Typography.Title level={3} style={{ margin: 0, fontWeight: 700 }}>
            Recuperar Conta
          </Typography.Title>
        </div>

        <Steps 
          current={currentStep} 
          size="small" 
          className="auth-steps-container"
          items={[
            { title: 'E-mail' },
            { title: 'Validação' },
            { title: 'Nova Senha' },
          ]}
        />

        {currentStep === 0 && (
          <Form layout="vertical" onFinish={requestResetCode} requiredMark={false}>
            <Typography.Paragraph type="secondary" style={{ textAlign: 'center', marginBottom: 24 }}>
              Informe o e-mail da sua conta para receber o código de validação.
            </Typography.Paragraph>
            <Form.Item 
              name="email" 
              label="Seu e-mail acadêmico"
              rules={[{ required: true, type: 'email', message: 'Insira um e-mail válido' }]}
            >
              <Input size="large" placeholder="seuemail@if.edu.br" />
            </Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large" 
              block 
              loading={isRequesting} 
              style={{ height: 48, marginTop: 12 }}
            >
              Enviar Código
            </Button>
          </Form>
        )}

        {currentStep === 1 && (
          <Form layout="vertical" onFinish={validateCode} requiredMark={false}>
            <Typography.Paragraph type="secondary" style={{ textAlign: 'center', marginBottom: 24 }}>
              Enviamos um código de 6 dígitos para <br/> <strong>{email}</strong>
            </Typography.Paragraph>
            <Form.Item 
              name="code" 
              rules={[{ required: true, message: 'Insira o código de 6 dígitos' }]}
            >
              <Input 
                size="large" 
                placeholder="000000" 
                style={{ textAlign: 'center', letterSpacing: 8, fontSize: 24, fontWeight: 700 }} 
                maxLength={6} 
              />
            </Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large" 
              block 
              loading={isValidating} 
              style={{ height: 48, marginTop: 12 }}
            >
              Validar Código
            </Button>
            <Button type="text" block style={{ marginTop: 12 }} onClick={() => setCurrentStep(0)}>
              Voltar e corrigir e-mail
            </Button>
          </Form>
        )}

        {currentStep === 2 && (
          <Form layout="vertical" onFinish={resetPassword} requiredMark={false}>
            <Typography.Paragraph type="secondary" style={{ textAlign: 'center', marginBottom: 24 }}>
              Crie uma nova senha segura para sua conta.
            </Typography.Paragraph>
            
            <Form.Item 
              name="newPassword" 
              label="Nova Senha"
              rules={[{ required: true, message: 'Escolha uma nova senha' }]}
            >
              <Input.Password size="large" placeholder="••••••••" />
            </Form.Item>

            <Form.Item 
              name="confirmPassword" 
              label="Confirme a Nova Senha"
              dependencies={['newPassword']}
              rules={[
                { required: true, message: 'Confirme a senha' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPassword') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('As senhas não coincidem'));
                  },
                }),
              ]}
            >
              <Input.Password size="large" placeholder="••••••••" />
            </Form.Item>

            <Button 
              type="primary" 
              htmlType="submit" 
              size="large" 
              block 
              loading={isResetting} 
              style={{ height: 48, marginTop: 12 }}
            >
              Redefinir e Entrar
            </Button>
          </Form>
        )}

        <div className="auth-footer">
          <AuthLink to="/login">Voltar para o Login</AuthLink>
        </div>
      </Card>
    </div>
  )
}
