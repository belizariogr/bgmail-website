"""Fictional mailboxes for the homepage's screenshots.

Usage: run BGMail once with BGMAIL_DEMO=1 and BGMAIL_DB=mail.db (and HOME on a
scratch folder), quit it, then run this in the same folder: it writes en.db and
pt.db. Open each with BGMAIL_DB=<file> and without BGMAIL_DEMO.
"""
import sqlite3,shutil,sys,re
T="font-family:Helvetica,Arial,sans-serif"
def trip(pt):
    L=lambda en,p: p if pt else en
    rows=[(L("Friday","Sexta"),L("Arrive by noon, lunch at the lake house","Chegada até o meio-dia, almoço na casa do lago")),
          (L("Saturday","Sábado"),L("Ridge trail, 11 km, back before sunset","Trilha da serra, 11 km, volta antes do pôr do sol")),
          (L("Sunday","Domingo"),L("Slow breakfast, then the drive home","Café sem pressa e estrada de volta"))]
    tr="".join(f'<tr><td style="padding:12px 16px;border-top:1px solid #8884;width:110px"><b>{a}</b></td><td style="padding:12px 16px;border-top:1px solid #8884">{b}</td></tr>' for a,b in rows)
    return f'''<html><body style="{T};font-size:15px;line-height:1.6"><p>{L("Hi Alex,","Oi, Alex!")}</p>
<p>{L("The lake house is booked, so here is the plan for the weekend. Nothing is set in stone except the trail, which needs an early start.","A casa do lago está reservada, então segue o plano do fim de semana. Nada é fixo, só a trilha, que pede para sair cedo.")}</p>
<table width="100%" cellspacing="0" style="border-collapse:collapse;border-bottom:1px solid #8884">{tr}</table>
<p>{L("<b>What to bring:</b>","<b>O que levar:</b>")}</p><ul><li>{L("Hiking boots and a light jacket","Bota de trilha e um casaco leve")}</li><li>{L("Your camera, the view is worth it","Sua câmera, a vista vale a pena")}</li><li>{L("Something for the Saturday barbecue","Algo para o churrasco de sábado")}</li></ul>
<p>{L("Can you confirm by Wednesday? Then I will close the headcount with Daniel.","Você confirma até quarta? Aí eu fecho o número de pessoas com o Daniel.")}</p><p>{L("See you there,","Até lá,")}<br>Marina</p></body></html>'''
EN=[("Daniel Reyes","daniel@northwind.example","Contract, final version","Both sides signed off on clause 4. The clean copy is attached.","10:42",1,0,1),
("Harbor Books","news@harborbooks.example","Six novels for a long weekend","Our December picks, from a lighthouse mystery to a family saga.","10:15",1,0,0),
("Priya Nair","priya@northwind.example","Notes from this morning","Short version: we ship on the 14th and the onboarding copy is done.","09:38",1,1,0),
("Marina Duarte","marina@duarte.example","Plan for the lake weekend","The lake house is booked, so here is the plan for the weekend.","09:05",0,1,1),
("Tom Becker","tom@becker.example","Re: Guitar lessons","Thursday at six works for me. Bring the old strings too.","08:51",0,0,0),
("Fern & Clay Studio","studio@fernclay.example","Your workshop seat is confirmed","Wheel throwing for beginners, Saturday at 14:00.","Yesterday",0,0,0),
("Elena Costa","elena@northwind.example","Budget for the first quarter","I moved two lines around. Have a look before Friday.","Yesterday",0,0,1),
("Lucas Moreau","lucas@moreau.example","Photos from the harbor","Forty-two pictures, and only three of them are of seagulls.","Yesterday",0,1,1),
("City Library","loans@citylibrary.example","Two books are due next week","Renew online or drop them off at any branch.","Mon",0,0,0),
("Grace Lin","grace@lin.example","Dinner on the 12th?","We found the place with the handmade noodles again.","Mon",0,0,0),
("Northwind Travel Desk","travel@northwind.example","Itinerary for Lisbon","Outbound on the 9th, return on the 13th. Seats are confirmed.","Sun",0,0,1)]
PT=[("Daniel Reis","daniel@northwind.example","Contrato, versão final","Os dois lados aprovaram a cláusula 4. A cópia limpa está em anexo.","10:42",1,0,1),
("Livraria do Porto","novidades@livrariadoporto.example","Seis romances para o feriado","As escolhas de dezembro, do mistério no farol à saga de família.","10:15",1,0,0),
("Priscila Nunes","priscila@northwind.example","Anotações de hoje cedo","Resumindo: lançamos no dia 14 e o texto de boas-vindas está pronto.","09:38",1,1,0),
("Marina Duarte","marina@duarte.example","Plano para o fim de semana no lago","A casa do lago está reservada, então segue o plano.","09:05",0,1,1),
("Tomás Becker","tomas@becker.example","Re: Aulas de violão","Quinta às seis está ótimo. Traga as cordas velhas também.","08:51",0,0,0),
("Ateliê Barro e Folha","atelie@barroefolha.example","Sua vaga na oficina está confirmada","Torno para iniciantes, sábado às 14h.","Ontem",0,0,0),
("Helena Costa","helena@northwind.example","Orçamento do primeiro trimestre","Mudei duas linhas de lugar. Dê uma olhada até sexta.","Ontem",0,0,1),
("Lucas Moreira","lucas@moreira.example","Fotos do porto","Quarenta e duas fotos, e só três são de gaivotas.","Ontem",0,1,1),
("Biblioteca Municipal","emprestimos@biblioteca.example","Dois livros vencem na semana que vem","Renove pela internet ou devolva em qualquer unidade.","Seg",0,0,0),
("Graça Lima","graca@lima.example","Jantar no dia 12?","Achamos de novo aquele lugar da massa feita à mão.","Seg",0,0,0),
("Viagens Northwind","viagens@northwind.example","Roteiro para Lisboa","Ida no dia 9, volta no dia 13. Os assentos estão confirmados.","Dom",0,0,1)]
for lang,M in(("en",EN),("pt",PT)):
    f=f"{lang}.db"; shutil.copy("mail.db",f); d=sqlite3.connect(f); d.execute("pragma foreign_keys=on")
    d.execute("delete from messages"); d.execute("delete from accounts where id>3")
    P=lang=="pt"
    d.execute("update accounts set name=?,email='alex@duarte.example' where id=1",("Pessoal" if P else "Personal",))
    d.execute("update accounts set name=?,email='alex@northwind.example' where id=2",("Trabalho" if P else "Work",))
    d.execute("update accounts set name=?,email='alex@fieldnotes.example' where id=3",("Estúdio" if P else "Studio",))
    d.execute("delete from folders where path like 'user:A Very%' or path in('user:Receipts','user:Travel')")
    if P:
        for a,b in(("Clients","Clientes"),("Invoices","Faturas"),("Projects","Projetos")): d.execute("update folders set path=?,display_name=? where path=?",("user:"+b,b,"user:"+a))
    for i,(s,e,sub,pv,t,u,st,at) in enumerate(M):
        html=trip(P) if "lake" in sub or "lago" in sub else f"<p>{pv}</p>"
        txt=re.sub("<[^>]+>"," ",html)
        acc=2 if "northwind" in e else 1
        to="Alex <alex@%s.example>"%("northwind" if acc==2 else "duarte")
        c=d.execute("insert into messages(account_id,sender,sender_email,subject,plain_text,raw_content,raw_format,preview,search_text,received_at,sort_order,unread,starred,has_attachment,folders_csv,to_addrs) values(?,?,?,?,?,?,'html',?,?,?,?,?,?,?,?,?)",(acc,s,e,sub,txt,html,pv,(sub+" "+s+" "+txt).lower(),t,i,u,st,at,",sys:flagged,sys:inbox," if st else ",sys:inbox,",to))
        if i==3: d.execute("insert into attachments(message_id,filename,mime_type,size) values(?,?,?,?)",(c.lastrowid,"mapa-da-trilha.pdf" if P else "ridge-trail-map.pdf","application/pdf",1840000))
    d.commit(); d.close()
