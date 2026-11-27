import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';

// Gerenciamento de usuários pelo administrador:
//   operacao: "listar"           -> retorna lista de usuários (id, email, nome, perfil)
//   operacao: "atualizar_perfil" -> define o perfil (admin/funcionario) de um usuário
export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Não autorizado' }, { status: 401 });
    if (user.role !== 'admin' && user.perfil !== 'admin') {
      return Response.json({ error: 'Apenas administradores podem gerenciar usuários' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const operacao = body?.operacao;

    if (operacao === 'listar') {
      const users = await base44.asServiceRole.entities.User.list();
      return Response.json({
        users: users.map((u) => ({
          id: u.id,
          email: u.email,
          nome: u.nome_exibicao || u.full_name || '',
          perfil: u.perfil || 'funcionario'
        }))
      });
    }

    if (operacao === 'atualizar_perfil') {
      const alvoId = String(body?.usuario_id || '');
      const novoPerfil = body?.perfil;
      if (!alvoId) return Response.json({ error: 'Usuário inválido' }, { status: 400 });
      if (novoPerfil !== 'admin' && novoPerfil !== 'funcionario') {
        return Response.json({ error: 'Perfil inválido' }, { status: 400 });
      }
      await base44.asServiceRole.entities.User.update(alvoId, { perfil: novoPerfil });
      return Response.json({ ok: true });
    }

    return Response.json({ error: 'Operação inválida' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}