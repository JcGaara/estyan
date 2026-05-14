export interface AuthConfigAzureB2c {
    authority: string; // URL del servidor de autorización (e.g., Azure, tu propio backend)
    client_id: string;  // ID de cliente registrado
    redirect_uri: string; // URL de redirección tras autenticación
    response_type: string; // Tipo de respuesta (e.g., 'token', 'id_token')
    scope: string; // Scopes requeridos (e.g., 'openid profile email')
    post_logout_redirect_uri: string;
    state: string;
    nonce: string;
}

