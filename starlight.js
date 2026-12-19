(()=>{
'use strict';
const _x91=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob("eyJjb21tb24uZ2xzbCI6IiN2ZXJzaW9uIDMwMCBlc1xucHJlY2lzaW9uIGhpZ2hwIGZsb2F0O1xudW5pZm9ybSBmbG9hdCB0aW1lLGFzcGVjdCxzY3JlZW5ILHNjYWxlLGJhc2UsYW5nbGU7XG51bmlmb3JtIGludCB0aWVyO1xudW5pZm9ybSB2ZWMyIHBhbjtcbnVuaWZvcm0gdmVjNCB0aW1lbGluZTtcbnVuaWZvcm0gdmVjMiB3YWtlWzRdO1xudW5pZm9ybSBmbG9hdCBwdWxsLHN0YWdlO1xuY29uc3QgZmxvYXQgaG9yaXpvbj0uMzczO1xuZmxvYXQgaGFzaCh2ZWMyIHApe1xudmVjMyBhPWZyYWN0KHZlYzMocC54eXgpKnZlYzMoLjEwMzEsLjEwMywuMDk3MykpO1xuYSs9ZG90KGEsYS55engrMzMuMzMpO1xucmV0dXJuIGZyYWN0KChhLngrYS55KSphLnopO1xufVxuZmxvYXQgbm9pc2UodmVjMiBwKXtcbnZlYzIgYT1mbG9vcihwKSxmPWZyYWN0KHApOyBmPWYqZiooMy4tMi4qZik7XG5yZXR1cm4gbWl4KG1peChoYXNoKGEpLGhhc2goYSt2ZWMyKDEsMCkpLGYueCksbWl4KGhhc2goYSt2ZWMyKDAsMSkpLGhhc2goYSsxLiksZi54KSxmLnkpO1xufVxuZmxvYXQgc3EoZmxvYXQgYSl7cmV0dXJuIGEqYTt9XG4iLCJsYWtlLmZyYWciOiJpbiB2ZWMyIHV2O1xudW5pZm9ybSBzYW1wbGVyMkQgc2t5LHRyZWU7XG5vdXQgdmVjNCBjb2xvcjtcbnZlYzMgYmxvb20odmVjMiBwKXtcbmZsb2F0IGw9bWF4KDEuLGxvZzIoc2NyZWVuSC8yMTAuKSk7XG52ZWMzIGE9dGV4dHVyZUxvZCh0cmVlLHAsbCkucmdiLGI9dGV4dHVyZUxvZCh0cmVlLHAsbCsxLjgpLnJnYjtcbnZlYzMgYz10ZXh0dXJlTG9kKHRyZWUscCxsKzMuMzgpLnJnYjtcbnJldHVybiBhKi4yK2IqLjI2K2MqLjM3O1xufVxudmVjMyBjb21wcmVzcyh2ZWMzIGMpe1xudmVjMyBoPW1heChjLS42MSx2ZWMzKDApKTtcbnJldHVybiBtaW4oYyx2ZWMzKC42MSkpKy4zOSooMS4tZXhwKC1oKjIuNTYpKTtcbn1cbnZvaWQgbWFpbigpe1xudmVjMiBwPXZlYzIoKHV2LngtLjUpKmFzcGVjdCx1di55KTtcbnZlYzMgYmc9dGV4dHVyZUxvZChza3ksdXYsMC4pLnJnYjtcbmZsb2F0IGg9aG9yaXpvbi1wLnk7XG5mbG9hdCB5PWJhc2UtcC55O1xuZmxvYXQgZmFsbG9mZj1zbW9vdGhzdGVwKC4xNCwuNjksYWJzKHV2LngtLjUpKy4yMyphYnModXYueS0uNTIpKTtcbmJnKj1taXgoLjc5LC42NixmYWxsb2ZmKTtcbmlmKGg+MC4pe1xuZmxvYXQgej0xLi8oLjA1NitoKTtcbnZlYzIgc3Q9dmVjMihwLngqeioyLjMseio1LjYpO1xuZmxvYXQgdD10aW1lKi4yNDtcbmZsb2F0IHc9bm9pc2Uoc3QrdmVjMih0LHQpKS0uNTtcbncrPS41MSoobm9pc2Uoc3QqMy42Myt2ZWMyKC10LHQpKS0uNSk7XG53Kz0uMjQqKG5vaXNlKHN0KjkuNC10KS0uNSk7XG5mbG9hdCByaXBwbGU9c21vb3Roc3RlcCguMCwuMDI3LGgpKnc7XG52ZWMyIHNoaWZ0PXZlYzIoLjA1MS9hc3BlY3QsLjExNikqcmlwcGxlKnNxcnQoaCk7XG52ZWMyIHM9dmVjMih1di54LGhvcml6b24raCoxLjU5KStzaGlmdDtcbmJnPXRleHR1cmVMb2Qoc2t5LHMsMS4xNiszLipoKS5yZ2IqdmVjMyguNjksLjY1LC43NCkqZXhwKC1oKjMuMTcpO1xuYmcrPXZlYzMoLjAwNCwuMDA5LC4wMjYpK3ZlYzMoLjAxNCwuMDI4LC4wNTkpKnc7XG52ZWMzIG1pc3Q9bWl4KHZlYzMoLjIzLC42OCwxLiksdmVjMyguOTMsLjU1LC45MSksLjUrLjUqc2luKHAueCo2Lit0aW1lKi4xOCkpO1xuZmxvYXQgc2hlZW49ZXhwKC1zcSgoeS0uMDA3KnNpbihwLngqNi4rLjI0KnRpbWUpKy4wMSp3KSoyMy4pLXNxKHAueCoyLjkzKSk7XG5mbG9hdCBzcGFyaz1leHAoLXNxKCh0aW1lbGluZS54LTQuMzUpKjIuKSk7XG5mbG9hdCBzdHJlbmd0aD1zbW9vdGhzdGVwKC4wLDIuLHRpbWVsaW5lLngpKnN0YWdlO1xuYmcrPW1pc3QqKC4yMSsuMjIqc3BhcmspKnNoZWVuKigxLit3Ki41Nikqc3RyZW5ndGg7XG5mbG9hdCByPWxlbmd0aCh2ZWMyKHAueCx5KjYuNikvbWF4KC41LHNjYWxlKy45Myp5KSkrLjAyMSp3O1xuZmxvYXQgY3Jlc3Q9ZnJhY3Qocio3LjQtdGltZSouMTU1KTtcbmZsb2F0IGFyYz1leHAoLXNxKChjcmVzdC0uNSkqMjkuKSkrLjI4KmV4cCgtc3EoKGNyZXN0LS41NSkqOC4pKTtcbmJnKz12ZWMzKC42MiwuNzksMS4pKmFyYypzdHJlbmd0aCpleHAoLXNxKChyLS4zMikqMy42KSkqKC4yNCsuNDMqdykqc21vb3Roc3RlcCguMDUsLjE1LGgpO1xuYmcqPW1peCguODMsLjcxLGZhbGxvZmYpO1xuaWYoeT4wLil7XG52ZWMyIHE9dmVjMih1di54LGJhc2UreSoxLjY1KStzaGlmdCp2ZWMyKC4zOCwuNTMpO1xudmVjMyByZWZsZWN0aW9uPXRleHR1cmVMb2QodHJlZSxxLC40Mit5KjYuMSkucmdiO1xucmVmbGVjdGlvbis9dGV4dHVyZUxvZCh0cmVlLHEsMy44KS5yZ2IqLjU1O1xuYmcrPXJlZmxlY3Rpb24qZXhwKC15KjcuMykqKC43Ky4yMSp3KSooMS4tLjUxKnRpbWVsaW5lLnkpKnNtb290aHN0ZXAoMC4sLjAxMix5KTtcbn1cbmJnKj0xLi0uNTgqc21vb3Roc3RlcCguMDAzLC4wODYseSkqZXhwKC1zcShwLngqMi44NikpO1xufVxudmVjMyBjPWJnK3RleHR1cmVMb2QodHJlZSx1diwwLikucmdiK2Jsb29tKHV2KTtcbmMqPTEuLS40MypzbW9vdGhzdGVwKC4yNiwuODMsbGVuZ3RoKCh1di0uNSkqdmVjMigxLiwxLjIpKSk7XG5jKz0oaGFzaChnbF9GcmFnQ29vcmQueHkpLS41KS8xNzUuO1xuY29sb3I9dmVjNChjb21wcmVzcyhjKSwxLik7XG59XG4iLCJtb3Rpb24uZ2xzbCI6IlxubWF0MiByb3RhdGUoZmxvYXQgYSl7cmV0dXJuIG1hdDIoY29zKGEpLHNpbihhKSwtc2luKGEpLGNvcyhhKSk7fVxuZmxvYXQgZ2F1c3MoZmxvYXQgZil7cmV0dXJuIGV4cCgtZipmKTt9XG52ZWMzIGRyaWZ0KHZlYzMgc2VlZCxmbG9hdCBwaGFzZSxmbG9hdCB0KXtcbmZsb2F0IHU9c2VlZC54KjIuLTEuLHY9c2VlZC55KjIuLTEuO1xuZmxvYXQgej1zZWVkLnoqMS42NS0uODc7XG5mbG9hdCB3aWR0aD1tYXgoYXNwZWN0LC41NSk7XG5mbG9hdCB4PSh1Ki42NSsuMDY0KnNpbihwaGFzZSt0Ki4xMTMpKy4wNjgqc2luKDQuKnYreit0Ki4xNjcpKSp3aWR0aDtcbmZsb2F0IHdhdmU9LjA2NSpzaW4oNC44KngreioyLjMrdCouMzMpKy4wMzYqc2luKDguKngtMS44KnotdCouMzYpO1xuZmxvYXQgeT0uMjYrdiooLjE5Ky4yMSpzZWVkLngrLjExMypjb3MocGhhc2UpKSArd2F2ZSsuMDU4KmNvcyhwaGFzZSt0Ki4yOSk7XG5pZihwaGFzZTwyLjQ4KXtcbmZsb2F0IGJhbmQ9cGhhc2U8MS4yOD8xLjotMS47XG55PS4yNDgrLjEzMipzaW4oeCozLjQreiouODUrdCouMjMrYmFuZCoxLjY1KSsuMDI3KmNvcygxMS4qeC10Ki4zMykrdiooLjAxOSsuMDc5KmFicyh2KSk7XG59XG52ZWMzIHE9dmVjMyh4LHktLjI0NSx6KTtcbnEueHo9cm90YXRlKHQqLjA1NCt0aW1lbGluZS56KSpxLnh6O1xucS55ej1yb3RhdGUodGltZWxpbmUudysuMDQ3KnNpbih0Ki4yNSkpKnEueXo7XG5yZXR1cm4gcSt2ZWMzKDAsLjI0NSwwKTtcbn1cbnZlYzIgYXR0cmFjdCh2ZWMyIHAsZmxvYXQgaW5mbHVlbmNlLGZsb2F0IHNlZWQsb3V0IGZsb2F0IGZsYXJlKXtcbnZlYzIgZGlmZj12ZWMyKDAuKTtmbGFyZT0wLjtcbmZvcihpbnQgaT0wO2k8NDtpKyspe1xudmVjMiBkPSh3YWtlW2ldLXApKnZlYzIoYXNwZWN0LDEuKTtcbmZsb2F0IHdlaWdodD1leHAoLWRvdChkLGQpKjY0LikqKDEuLS4yMSpmbG9hdChpKSkqcHVsbDtcbmRpZmYrPShkKi4xOSt2ZWMyKGQueSwtZC54KSooLjEyKy4wNypzZWVkKSkqd2VpZ2h0O1xuZmxhcmUrPXdlaWdodCouMjg7XG59XG5yZXR1cm4gcCtpbmZsdWVuY2UqZGlmZi92ZWMyKGFzcGVjdCwxLik7XG59XG4iLCJwbGFuZS52ZXJ0Ijoib3V0IHZlYzIgdXY7XG52b2lkIG1haW4oKXtcbnV2PXZlYzIoKGdsX1ZlcnRleElEPDwxKSYyLGdsX1ZlcnRleElEJjIpO1xuZ2xfUG9zaXRpb249dmVjNCh1dioyLi0xLiwwLDEpO1xufVxuIiwicG9pbnRzLmZyYWciOiJpbiB2ZWM0IGxpZ2h0O1xuaW4gdmVjMyBwYXJhbXM7XG5mbGF0IGluIGludCBtb2RlO1xub3V0IHZlYzQgY29sb3I7XG5mbG9hdCBnbGludCh2ZWMyIHApe1xudmVjMiBhPWFicyhwKTtcbnJldHVybiBleHAoLW1pbihhLngsYS55KSo4My4tbGVuZ3RoKGEpKjQuMyk7XG59XG5mbG9hdCBsaW5lU2VnKHZlYzIgcCx2ZWMyIGEsdmVjMiBiKXtcbnZlYzIgdj1iLWE7cmV0dXJuIGxlbmd0aChwLWEtdipjbGFtcChkb3QocC1hLHYpL2RvdCh2LHYpLDAuLDEuKSk7XG59XG5mbG9hdCBjcnlzdGFsKHZlYzIgcCl7XG5mbG9hdCBhPWF0YW4ocC55LHAueCkrcGFyYW1zLngscj1sZW5ndGgocCk7XG5hPWFicyhtb2QoYSsuNTIzNTk5LDEuMDQ3MTk4KS0uNTIzNTk5KTtcbnZlYzIgcT1yKnZlYzIoY29zKGEpLHNpbihhKSk7XG5mbG9hdCBkPWxpbmVTZWcocSx2ZWMyKDApLHZlYzIoLjg5LDApKTtcbmQ9bWluKGQsbGluZVNlZyhxLHZlYzIoLjQxLDApLHZlYzIoLjYzLC4yMjMpKSk7XG5kPW1pbihkLGxpbmVTZWcocSx2ZWMyKC42MSwwKSx2ZWMyKC43NywuMTU4KSkpO1xuZD1taW4oZCxsaW5lU2VnKHEsdmVjMiguMTIsMCksdmVjMiguMjksLjE3MykpKTtcbmZsb2F0IHc9LjAyNysuMDE3KnBhcmFtcy55O1xucmV0dXJuIGV4cCgtc3EoZC93KSkqMS4xOStleHAoLWQqMTIuKSouNTU7XG59XG52b2lkIG1haW4oKXtcbnZlYzIgcD1nbF9Qb2ludENvb3JkKjIuLTEuO2Zsb2F0IHI9bGVuZ3RoKHApO1xuaWYocj4xLilkaXNjYXJkO1xudmVjMyBjPWxpZ2h0LnJnYjtcbmZsb2F0IG09MC47XG5pZihtb2RlPT03fHxtb2RlPT04KXtcbm09ZXhwKC1zcShyKjMuOSkpKy4xNSpleHAoLXNxKHIqMi4pKTtcbmlmKG1vZGU9PTggJiYgcGFyYW1zLno+LjcpbT1taXgobSwuNDMqKDEuLXNtb290aHN0ZXAoLjI2LC42OCxyKSksc21vb3Roc3RlcCguNywxLixwYXJhbXMueikpO1xuaWYobW9kZT09NyAmJiBwYXJhbXMueD4xLjg5KW0rPS41NypnbGludChwKTtcbn1lbHNlIGlmKG1vZGU9PTkpe1xudmVjMiBxPXAqMy41NjtmbG9hdCB0PWF0YW4ocS54LC1xLnkpLGI9YWJzKG1vZCh0Ky42MjgzMTg1LDEuMjU2NjM3KS0uNjI4MzE4NSk7XG5mbG9hdCBlZGdlPS4yNi8oLjI2KmNvcyhiKSsuNjQqc2luKGIpKTtcbmZsb2F0IGluc2lkZT0xLi1zbW9vdGhzdGVwKGVkZ2UtLjAzNCxlZGdlKy4wMTksbGVuZ3RoKHEpKTtcbmZsb2F0IGZhY2V0PXN0ZXAoMC4sc2luKHQqNS4pKTtcbmZsb2F0IHR3aW5rbGU9LjUrLjUqY29zKDMuKnQrLjU3KnRpbWUpO1xuYz1taXgodmVjMygxLiwuNTQsLjE4KSx2ZWMzKDEuLC44OSwuNjIpLC4yNSp0d2lua2xlKy42NypmYWNldCk7XG5tPWluc2lkZSooLjU0Ky42NCpmYWNldCsuNDMqdHdpbmtsZSkrLjI1KmV4cCgtcio0LjgpKy41MipnbGludChwKSsuMzEqZXhwKC1zcShyKjkuKSk7XG5tKz0uODUqZXhwKC1zcSgobGVuZ3RoKHEpLWVkZ2UpKjIyLikpO1xufWVsc2UgaWYobW9kZT09Myl7XG5tPWNyeXN0YWwocCoxLjgpKy4zKmV4cCgtcio0Lik7XG5jPW1peChjLHZlYzMoMS4pLC40NCk7XG59ZWxzZSBpZihtb2RlPT00KXtcbmZsb2F0IGI9cioxLjg7XG5tPS42OCpleHAoLXNxKChiLS44NCkqMTAuKSkrLjE4KmV4cCgtYioxLjU1KSsxLjU1KmV4cCgtODUuKmRvdChwKy4yMixwKy4yMikpO1xubSs9LjM4KmV4cCgtc3EoKGItLjcxKSoxMi4pKSpzbW9vdGhzdGVwKC4wMiwuMjgscC55KTtcbn1lbHNlIGlmKG1vZGU9PTJ8fG1vZGU9PTUpe1xubT0xLjEyKmV4cCgtc3Eocio4LjEpKSsuMjkqZXhwKC1yKjYuNCkrLjIyKmdsaW50KHApO1xuaWYobW9kZT09NSltKz0xLjAyKmdsaW50KHApKy4yNipnbGludChtYXQyKC43MDcsLjcwNywtLjcwNywuNzA3KSpwKTtcbmM9bWl4KGMsdmVjMygxLiksLjIxKTtcbn1lbHNlIG09ZXhwKC1zcShyKjIuNjEpKSsuMDc1KmV4cCgtcioyLjkpO1xuY29sb3I9dmVjNChjKm0qbGlnaHQuYSwwLik7XG59XG4iLCJwb2ludHMudmVydCI6ImxheW91dChsb2NhdGlvbj0wKSBpbiB2ZWM0IG9yaWdpbjtcbmxheW91dChsb2NhdGlvbj0xKSBpbiB2ZWM0IHRhbmdlbnQ7XG5sYXlvdXQobG9jYXRpb249MikgaW4gdmVjNCB0aW50U2VlZDtcbm91dCB2ZWM0IGxpZ2h0O1xub3V0IHZlYzMgcGFyYW1zO1xuZmxhdCBvdXQgaW50IG1vZGU7XG52b2lkIG1haW4oKXtcbmludCBtPWludChvcmlnaW4udyk7IG1vZGU9bTtcbnZlYzMgc2VlZD10YW5nZW50Lnh5ejtcbmZsb2F0IHBoPXRpbnRTZWVkLmEsIGQ9dGFuZ2VudC53LGFnZT10aW1lbGluZS54LHQ9dGltZTtcbmZsb2F0IHNwcmVhZD10aW1lbGluZS55O1xudmVjMyBjPXRpbnRTZWVkLnJnYjtcbmZsb2F0IGE9MS4sc2l6ZT0xLjtcbmZsb2F0IGZsaWNrPS41Ky41KnNpbihwaCo1Lit0KigxLjI1KzEuNCpzZWVkLnopKTtcbnZlYzMgcG9zPW9yaWdpbi54eXo7XG5pZihtPT03fHxtPT04KXtcbnZlYzIgcD1wb3MueHk7XG5pZihtPT03KXtcbnAueCs9LjAwNipzaW4odCouMDYyK3BoKTtcbmE9KC4xNSsuNTQqZmxpY2spKnNtb290aHN0ZXAoLjQsLjU2LHAueSk7XG5zaXplPWQqc2NyZWVuSDtcbn1lbHNle1xucC55LT10KiguMDE0Ky4wNTIqcG9zLnorLjAwNipzaW4ocGgpKTtcbnAueCs9KC4wMzkqc2luKHQqLjI5K3BoKSt0Ki4wMDYqKHBvcy56Ky40KSkvbWF4KC42NSxhc3BlY3QpO1xucD1mcmFjdChwKTthPSguMjUrLjM5KmZsaWNrKSooMS4tLjc5KnBvcy56KTtcbnNpemU9KGQrLjAxMipwb3cocG9zLnosNS4pKSpzY3JlZW5IO1xufVxuZ2xfUG9zaXRpb249dmVjNChwKjIuLTEuLDAuLDEuKTtcbmdsX1BvaW50U2l6ZT1tYXgoMi4sc2l6ZSozLjIpO2xpZ2h0PXZlYzQoYyxhKTtwYXJhbXM9dmVjMyhzaXplLHBoLHBvcy56KTtyZXR1cm47XG59XG5mbG9hdCBoPWNsYW1wKChwb3MueS0uMDA5KS8uNTM1LDAuLDEuKTtcbmZsb2F0IGFuZ2xlMD1hbmdsZSt0aW1lbGluZS56O1xuZmxvYXQgcmlzZT0oYWdlLS4zOCkqLjMyNDtcbmZsb2F0IGJ1aWxkPXNtb290aHN0ZXAoaC0uMDMsaCsuMDQ4LHJpc2UpO1xuZmxvYXQgd2F2ZT1nYXVzcygocmlzZS1oKSoyNC4pKigxLi1zbW9vdGhzdGVwKC44OCwxLjA4LHJpc2UpKTtcbmZsb2F0IGlnbml0ZT1zbW9vdGhzdGVwKDMuMjIsMy45NyxhZ2UtMS4zOCooMS4taCktc2VlZC54Ki4yOCk7XG5mbG9hdCBtZWx0PTAuLGZvY3VzPTAuO1xudmVjMyBjb3JlPXBvcztcbmlmKG09PTEzKXtcbmZsb2F0IHU9cG9zLng7XG5mbG9hdCBoZWFkPXJpc2UtLjEwOCp1O1xuZmxvYXQgdj1jbGFtcChoZWFkLDAuLDEuKTtcbmZsb2F0IHE9Ni4yODMxODUqKDYuNDUqdisuMDc0KnNpbih2KjcuKSsuMDI1KSthbmdsZTA7XG5mbG9hdCByYWQ9LjIwNCpwb3cobWF4KC4wMDEsMS4tdiksLjg3KSsuMDAzO1xuY29yZT12ZWMzKHJhZCpjb3MocSksLjAwOSt2Ki41MzUscmFkKnNpbihxKSk7XG5jb3JlLnh5Kz0uMDA5KnBvcy55eip1O1xuY29yZT1taXgoY29yZSx2ZWMzKDAuLC41NjIsMC4pLHNtb290aHN0ZXAoLjk5MiwxLjA0MixoZWFkKSk7XG5hPSgxLi1zbW9vdGhzdGVwKC4wLDEuLHUpKSooLjMyKy42MSpmbGljaykqc21vb3Roc3RlcCgtLjA0LC4wMixoZWFkKTtcbmEqPSgxLi1zbW9vdGhzdGVwKDEuMDIsMS4xMixoZWFkKSkqKDEuLXNtb290aHN0ZXAoLjAsLjQ1LHNwcmVhZCkpO1xuaWYodT09MC4pe21vZGU9NTthKj0yLjE4O31cbn1lbHNlIGlmKG09PTEyKXtcbmZsb2F0IHU9cG9zLng7XG5mbG9hdCBsZWFkPS40OSp0K3RpbWVsaW5lLnoqLjMyO1xuZmxvYXQgcT1sZWFkLXUqNS42NDtcbmZsb2F0IHI9LjM2NSsuMDQxKnNpbihxKjIuKy4xMyp0KTtcbmZsb2F0IHdpZHRoPW1pbigxLiwuNDI4KmFzcGVjdC9zY2FsZS9yKTtcbmNvcmU9dmVjMyh3aWR0aCpyKmNvcyhxKSwuMTg1Ky4xMTcqY29zKHErLjQ3KSsuMDQ4KnNpbihxKjIuKy4yMyp0KSxyKnNpbihxKSk7XG5jb3JlLnkrPS4wMjUqc2luKHQqLjQrcSkrcG9zLnkqKC4yNCt1KjEuNzUpO1xuY29yZS55PS4wNDgrLjUqKGNvcmUueS0uMDQ4K3NxcnQoc3EoY29yZS55LS4wNDgpKy4wMDE2KSk7XG5jb3JlLngrPXBvcy56KiguMjErMS42NCp1KTtcbmE9KC45Ny0uNzEqdSkqKC4zNisuNzEqZmxpY2spKnNtb290aHN0ZXAoMy4xNSw1LjI3LGFnZS0xLjI1KnUpO1xuYSo9MS4tc21vb3Roc3RlcCguNzIsMS4sdSk7XG5hKj0uNDUrLjU1KnNtb290aHN0ZXAoLS4yNywuMTcsY29yZS56KTtcbm1lbHQ9c21vb3Roc3RlcCguMDYsLjkxLHNwcmVhZCk7XG5jb3JlPW1peChjb3JlLGRyaWZ0KHNlZWQscGgsdCksbWVsdCk7XG5hKj0xLi0uNTkqbWVsdDtcbmlmKHU9PTAuKXttb2RlPTU7YSo9Mi41O31cbn1lbHNlIGlmKG09PTExKXtcbmNvcmUueHo9cm90YXRlKHQqLjA5Nyt0aW1lbGluZS56Ki4yMikqcG9zLnh6O1xuY29yZS54eio9LjY4Ky4zMipzbW9vdGhzdGVwKC4wLDIuMixhZ2UpKy4yNCpzcHJlYWQ7XG5jb3JlLnkrPS4wMDMqc2luKDQuKnBoK3QqLjgpLS4wMTg7XG5hPSguMisuODEqZmxpY2sqZmxpY2spKiguMTgrLjgyKnNtb290aHN0ZXAoLjA1LDEuMjcsYWdlKSkqKC42MysuMzcqaWduaXRlKTtcbmM9bWl4KGMsdmVjMyguNTcsLjgxLDEuKSwuMzcpO1xufWVsc2V7XG5mbG9hdCBkZWxheT0uMDI1Ky4xOSpzZWVkLngrLjA3NipoO1xuaWYobT09MClkZWxheSs9LjExO1xubWVsdD1zbW9vdGhzdGVwKGRlbGF5LC44MStzZWVkLnkqLjE2NSxzcHJlYWQpO1xuaWYobT09Nnx8bT09OSltZWx0PTAuO1xuZmxvYXQgdW5tYXBwZWQ9KDEuLWJ1aWxkKSooMS4tbWVsdCk7XG5mbG9hdCBhcmM9c2luKDMuMTQxNTkzKm1lbHQpO1xuY29yZS54ej1yb3RhdGUoYW5nbGUwK3VubWFwcGVkKjIuODUrLjE2KnNpbigxMi4qaCt0Ki40MykqKG09PTE/MS46LjEzKSkqcG9zLnh6O1xuY29yZS54eio9MS4rdW5tYXBwZWQqMS4xNDtcbmNvcmUueSs9LjAwMTUqc2luKHBoK3QqMS4wNykrLjAwOCpzaW4oNS4qaCt0Ki42MikqaCooMS4taCk7XG5pZihtPT0wfHxtPT02KXtcbmE9YnVpbGQqKC4zOSsuNzYqZmxpY2spKiguNjgrd2F2ZSouNzQpO1xuaWYobT09NilhKj0uNTcrLjI4KnNwcmVhZDtcbmVsc2UgYSo9Ljc2O1xuaWYobT09MHx8bT09NilhKj0uNzgrLjM4Km1heCgwLixjb3JlLnoqNS4pO1xufWVsc2UgaWYobT09MSl7XG5hPWJ1aWxkKiguMTYrLjUzKnBvdyhmbGljaywzLikpKiguNjUraWduaXRlKi4yNik7XG5jb3JlLnh6Kj0xLisuMDU0KmNvcyh0Ki44MitwaCk7XG59ZWxzZSBpZihtPT05fHxtPT0xMCl7XG5mbG9hdCBiaXJ0aD1zbW9vdGhzdGVwKDMuNCwzLjc1LGFnZSk7XG5mbG9hdCBnbG93PXNtb290aHN0ZXAoMy41OCw0LjI2LGFnZSk7XG5hPWJpcnRoKiguMjkrZ2xvdyouNzIrLjYyKmdhdXNzKChhZ2UtNC4xMykqMy4pKTtcbmlmKG09PTEwKXtcbmZsb2F0IHJpbmc9c21vb3Roc3RlcCgzLjgzLDUuMTEsYWdlKTtcbmNvcmUueHkrPXZlYzIoY29zKHBoKSxzaW4ocGgpKSpyaW5nKiguMDgrLjI0KnNlZWQueik7XG5jb3JlLnktPXJpbmcqcmluZyooLjE0Ky4xNipzZWVkLngpO1xuYSo9KDEuLXJpbmcpKiguMjcrLjY4KmZsaWNrKTtcbn1cbn1lbHNle1xuYT1pZ25pdGUqKC4yMysuNDEqZmxpY2srLjQyKnBvdyhmbGljaywxMC4pKTtcbmNvcmUrPXZlYzMoc2luKHBoK3QpLGNvcyhwaC10Ki44MyksMC4pKi4wMDM7XG59XG5pZihtIT02KXtcbnZlYzMgZGVzdGluYXRpb249ZHJpZnQoc2VlZCxwaCx0KTtcbmNvcmU9bWl4KGNvcmUsZGVzdGluYXRpb24sbWVsdCk7XG5jb3JlLnh6PXJvdGF0ZShhcmMqKC40OCtzZWVkLnoqLjY4KSkqY29yZS54ejtcbmNvcmUueSs9YXJjKiguMTYyKnNlZWQueSsuMDM1KnNpbig2LipoK3BoKS0uMDU1KTtcbmZsb2F0IGZsb3c9KG09PTF8fG09PTApPy4yMisuNjkqZmxpY2sqZmxpY2s6LjQ5Ky44MSpmbGljaztcbmlmKG09PTEwKWZsb3cqPS42MjtcbmE9bWl4KGEsZmxvdyxtZWx0KTtcbmlmKG09PTkpYSo9MS4tLjQ5KnNwcmVhZDtcbmlmKG09PTJ8fG09PTUpYSo9Ljg1LS4yNCptZWx0O1xuaWYobT09MiYmc2VlZC55Pi43Nil7Yz12ZWMzKDEuLC41MywuMTkpO2EqPTEuMzE7fVxuaWYobTwyKWM9bWl4KGMsdmVjMyguNDMsLjYxLDEuKSt2ZWMzKC4zOCwuMTIsLjAyKSpzZWVkLnosbWVsdCouNTQpO1xufVxufVxuaWYoYWJzKGNvcmUueik+LjcyKWNvcmUuej1zaWduKGNvcmUueikqKC43MisuMjQqdGFuaCgoYWJzKGNvcmUueiktLjcyKS8uMjQpKTtcbmZsb2F0IGRlcHRoPTEuLygxLi1jb3JlLnoqLjUzKTtcbnZlYzIgeHk9dmVjMihjb3JlLngsY29yZS55LWNvcmUueioobT09MTE/LjEyOTouMDgxKSkqZGVwdGg7XG52ZWMyIHA9dmVjMiguNSxiYXNlKSt4eSp2ZWMyKDEuL2FzcGVjdCwxLikqbWl4KHNjYWxlLDEuLG1lbHQpO1xucD1hdHRyYWN0KHAsbT09MTE/LjIzOm09PTY/LjA0NTouMTYrLjg0Km1lbHQsc2VlZC56LGZvY3VzKTtcbmEqPTEuK2ZvY3VzKjEuMjQ7XG5mbG9hdCBjbG9zZT1zbW9vdGhzdGVwKC4yOCwuODQsY29yZS56KSptZWx0O1xuZmxvYXQgcHg9c2NyZWVuSCpzY2FsZTtcbnNpemU9ZCpweCpkZXB0aDtcbmlmKG09PTkpc2l6ZSo9bWl4KDEuLC42NCxzcHJlYWQpO1xuaWYobT09Mnx8bT09M3x8bT09NHx8bT09NSlzaXplKj0xLittZWx0KiguMTQrLjQ4KnNlZWQueSk7XG5pZihtPDJ8fG09PTZ8fG09PTExfHxtPT0xMHx8bW9kZT09MTJ8fG1vZGU9PTEzKXtcbnNpemUqPTEuK2Nsb3NlKjEuNzU7XG5hKj1taW4oMS4sc2l6ZSkqbWl4KDEuLC41NSxjbG9zZSk7XG5pZihtPT0xMSlhKj0uMzM7XG5pZihtPT0wfHxtPT0xfHxtPT02KWEqPW1peCgxLiwuODksc21vb3Roc3RlcCguNywuOTksaCkpO1xuZ2xfUG9pbnRTaXplPW1heCgxLjgsc2l6ZSoyLjIzKTtcbn1lbHNlIGlmKG09PTN8fG09PTQpZ2xfUG9pbnRTaXplPW1heCgyLixzaXplKjEuOCk7XG5lbHNlIGlmKG09PTkpZ2xfUG9pbnRTaXplPW1heCgyLixzaXplKjMuNTYpO1xuZWxzZSBnbF9Qb2ludFNpemU9bWF4KDIuLHNpemUqKG09PTI/NS40OjIuMzQpKTtcbmlmKG0hPTExKSBhKj1taXgoMS4sc21vb3Roc3RlcCguMDEsLjMxNSxwLnkpLG1lbHQpO1xuaWYobSE9MTEmJm0hPTYpYSo9MS4tbWVsdCouOTEqc21vb3Roc3RlcCguNzgsLjk0LHAueSk7XG5mbG9hdCBmbGFzaD1nYXVzcygoYWdlLTQuMjIpKjIuMik7XG5hKj1zdGFnZSooMS4rZmxhc2gqLjE3KTtcbmdsX1Bvc2l0aW9uPXZlYzQocCoyLi0xLixjbGFtcCgtY29yZS56LC0uOTksLjk5KSwxLik7XG5saWdodD12ZWM0KGMsYSk7IHBhcmFtcz12ZWMzKHBoKy4yNCp0KihzZWVkLnotLjUpLGNsb3NlLHNlZWQueSk7XG59XG4iLCJza3kuZnJhZyI6ImluIHZlYzIgdXY7XG5vdXQgdmVjNCBjb2xvcjtcbnZlYzMgc2lsayh2ZWMyIHAsZmxvYXQgbil7XG5mbG9hdCB0PXRpbWUqLjExNys0LjEqbjtcbmZsb2F0IHg9cC54KyguNzQtcC55KSooLjMzKnAueC0uMTUrLjEzKnNpbihwLngqNi4rdCouNjUpKSsuMDI0KnNpbih0K3AueSo2Lik7XG5mbG9hdCB1PXgqNS42Ky42NCpzaW4oeCo2Lit0KSsuMjEqc2luKHgqMTUuLXQqLjUzKTtcbmZsb2F0IGFyYz0uNTYyKy4zNip4KngrLjA1NipzaW4oNC40KngrdCouNjUpKy4wMzMqc2luKHUrdCouODYpKy4wMjQqc2luKDIuMyp1LS42KnQpO1xuZmxvYXQgeT1wLnktYXJjO1xuZmxvYXQgcmF5cz0uNjkrLjM2Km5vaXNlKHZlYzIodSozLjIrdCouNjQsdCouNDQpKSsuMTkqbm9pc2UodmVjMih1KjE4LjUtdCouNzYsdCouMzIpKSsuMTEqbm9pc2UodmVjMih4KjMwNi4rdCx0Ki4zOCkpO1xuZmxvYXQgcmlkZ2U9MC4sdmVpbD0wLixiZWFtPTAuLHRocmVhZD0wLjtcbmludCBzYW1wbGVzPXRpZXI9PTI/MTQ6dGllcj09MT85OjU7XG5mb3IoaW50IGk9MDtpPDE0O2krKyl7XG5pZihpPj1zYW1wbGVzKWJyZWFrO1xuZmxvYXQgdz0oZmxvYXQoaSkrLjUpL2Zsb2F0KHNhbXBsZXMpLS41O1xuZmxvYXQgbD11KzEuMTMqdztcbmZsb2F0IGY9eS13Ki4wNDMtLjAyMSpzaW4oMS42NipsK3QqLjU5KS0uMDA2KnNpbig1LjEqbCt0KTtcbmZsb2F0IGE9KDEuLTMuOTYqdyp3KSooLjY1Ky40KnNpbihsKjMuK3QqLjQyK3cqMi4pKTtcbnRocmVhZCs9YSpleHAoLXNxKChmKy4wMDkpKjE4Ni4pKTtcbnJpZGdlKz1hKmV4cCgtc3EoKGYtLjAwNikqNjQuKSk7XG52ZWlsKz1hKmV4cCgtc3EoKGYtLjAzMykqMTkuKSk7XG5iZWFtKz1hKnNtb290aHN0ZXAoLS4wMTYsLjAzNSxmKSpleHAoLW1heChmLDAuKSo2LjkpO1xufVxuZmxvYXQgb3BhbD0uNSsuNSpzaW4oNC4yKngrdCouNTQtLjc2KTtcbnZlYzMgcmliYm9uPW1peCh2ZWMzKC4yMSwxLiwuODgpLHZlYzMoMS4sLjQ1LC43Miksb3BhbCk7XG52ZWMzIGdsb3c9bWl4KHZlYzMoLjA2NiwuNTgsLjk0KSx2ZWMzKC41MywuMjcsLjk0KSxvcGFsKTtcbmZsb2F0IGZhbGxvZmY9KC4yOCsuNzIqc21vb3Roc3RlcCguMDgsLjUsYWJzKHgpKSkqKC44NCsuMTYqc2luKDE3Lip4Ky41OCp0KSk7XG5yZXR1cm4gKHJpYmJvbioocmlkZ2UqLjc0K3ZlaWwqLjM0K3RocmVhZCouMzMpK2dsb3cqKC4zOCp2ZWlsK2JlYW0qMS4yNCkpKmZhbGxvZmYqcmF5cy9mbG9hdChzYW1wbGVzKTtcbn1cbmZsb2F0IHBlYWtzKGZsb2F0IHgpe1xuZmxvYXQgYT0uNTIsaD0wLjtcbmZvcihpbnQgaT0wO2k8ODtpKyspe1xuaCs9YSooMS4tYWJzKDIuKm5vaXNlKHZlYzIoeCwyNy4xNSkpLTEuKSk7XG54PXgqMi4xOSs3LjE0O2EqPS41MTtcbn1cbnJldHVybiBoO1xufVxudmVjMyBtZXRlb3IodmVjMiBwLGZsb2F0IHBoYXNlKXtcbmZsb2F0IGE9ZnJhY3QodGltZSouMDczK3BoYXNlKSxrPWZsb29yKHRpbWUqLjA3MytwaGFzZSk7XG52ZWMyIHN0YXJ0PXZlYzIoLjgqaGFzaCh2ZWMyKGsscGhhc2UpKS0uMTIsLjkzLS4xNSpoYXNoKHZlYzIocGhhc2Usays3LikpKTtcbnZlYzIgcT1wLXN0YXJ0O3E9bWF0MiguOTMyLC0uMzYyLC4zNjIsLjkzMikqcTtcbnEueCs9YSoxLjI3O1xuZmxvYXQgdz1leHAoLWFicyhxLnkpKjE0NDAuLW1heChxLngsMC4pKjE2Likqc21vb3Roc3RlcCgtLjAwMSwuMDAyLHEueCk7XG5mbG9hdCBtPWV4cCgtbGVuZ3RoKHEpKjU1MC4pKy4xKmV4cCgtbGVuZ3RoKHEpKjgwLik7XG5yZXR1cm4gdmVjMyguOCwuOTEsMS4pKih3Ki43K20pKnNtb290aHN0ZXAoMC4sLjA5LGEpKigxLi1zbW9vdGhzdGVwKC4xNSwuNDIsYSkpO1xufVxudm9pZCBtYWluKCl7XG52ZWMyIHA9dmVjMigodXYueC0uNSkqYXNwZWN0LHV2LnkpK3Bhbip2ZWMyKC4wMDYsMC4pO1xucC54Kj1taW4oMS44NCwxLjgvbWF4KDEuOCxhc3BlY3QpKSptYXgoMS4sbWluKDIuMSwxLjIvYXNwZWN0KSk7XG5mbG9hdCB2PXAueS1ob3Jpem9uO1xuaWYodjwtLjAwMyl7Y29sb3I9dmVjNCguMDI1LC4wNDcsLjA5MSwxLik7cmV0dXJuO31cbmZsb2F0IGNsb3VkPW5vaXNlKHAqdmVjMig1LiwxMC4pKy4wMTQqdGltZSkqLjU4K25vaXNlKHAqdmVjMigxMS4sMTkuKS0uMDEqdGltZSkqLjI5K25vaXNlKHAqMzEuKSouMTM7XG52ZWMzIGhhemU9bWl4KHZlYzMoLjI0LC40NCwuNjcpLHZlYzMoLjYsLjM3LC42MSksc21vb3Roc3RlcCgtLjY0LC42NyxwLngpKTtcbnZlYzMgc2t5PXZlYzMoLjAwOCwuMDE3LC4wNjkpK3ZlYzMoLjA0MiwuMDc5LC4xOCkqKC40NStjbG91ZCkqZXhwKC1tYXgoMC4sdikqMy40KTtcbnNreSs9aGF6ZSooLjI3Ky40KmNsb3VkKSpleHAoLXYqMTQuOCk7XG5za3krPXZlYzMoLjA2LC4wMzgsLjEzMikqc21vb3Roc3RlcCguMzMsLjg0LGNsb3VkKSooLjUrLjUqc2luKHAueCo3LitwLnkqNS4pKTtcbnZlYzMgbm9ydGhlcm49c2lsayhwLDAuKStzaWxrKHZlYzIoLXAueCouODctLjA2LHAueS0uMTI3KSwxLikqLjQ5O1xuc2t5Kz1ub3J0aGVybiooLjcxKy4yOSpzbW9vdGhzdGVwKC4wLDMuNix0aW1lbGluZS54KSkqKDEuLS4zMip0aW1lbGluZS55KTtcbnNreSs9bWV0ZW9yKHAsLjcpK21ldGVvcihwLC4yMSk7XG5pZih2PC4yMil7XG5mbG9hdCB3aW5nPXNtb290aHN0ZXAoLjA3LC45MixhYnMocC54KSk7XG5mb3IoaW50IGk9MDtpPDM7aSsrKXtcbmZsb2F0IGo9ZmxvYXQoaSk7XG5mbG9hdCB4PXAueCooNC4yK2oqLjU1KSs4LjE3Kmo7XG5mbG9hdCBhbXA9KC4wMzYrLjEyMip3aW5nKSooMS4tLjM0KmopO1xuZmxvYXQgaD1hbXAqKHBlYWtzKHgpKy4xOCk7XG5pZih2PGgrLjAwMil7XG5mbG9hdCBudj1jbGFtcCh2L2gsMC4sMS4pO1xuZmxvYXQgZHg9eCsodi1oKSoyLjMqc2lnbih4LS4yKSsuMDEzKm5vaXNlKHZlYzIoeCoxMy4sdiozNy4pKTtcbmZsb2F0IGN1dD1ub2lzZSh2ZWMyKGR4KjE3Lix2KjM4LikpKi41K25vaXNlKHZlYzIoZHgqMzkuLHYqNzQuKSkqLjMyK25vaXNlKHZlYzIoZHgqODIuLHYqMTYxLikpKi4xODtcbmZsb2F0IHNub3c9c21vb3Roc3RlcCguNTQsMS4xMyxudisuNTIqKGN1dC0uNTcpKSpzbW9vdGhzdGVwKC4yMywuNzMsY3V0KTtcbnZlYzMgcm9jaz12ZWMzKC4wMTgsLjA0MywuMTA0KStoYXplKiguMDYrLjE0NSpudisuMDM0KmNsb3VkKTtcbnJvY2srPXZlYzMoLjM3LC40NywuNjYpKnNub3cqKC4zNysuNjMqbnYpKiguNisuNTQqbm9pc2UodmVjMih4KjMuLDI3LikpKTtcbnJvY2srPWhhemUqLjIxKmV4cCgtdio0MS4pO1xucm9jays9aGF6ZSooLjEwNSsuMTIqY2xvdWQpKmV4cCgtc3EoKHYtLjAyMSkqMjguKSk7XG5za3k9bWl4KHNreSxyb2NrKmV4cCgtLjkzKmopLDEuLXNtb290aHN0ZXAoaC0uMDAxLGgrLjAwMSx2KSk7XG59XG59XG5mbG9hdCBjb2FzdD1ub2lzZSh2ZWMyKHAueCoxNC4sOC4xKSk7XG52ZWMyIGxvYz1wKnZlYzIoMzkyLiw1OTAuKTtcbmZsb2F0IGU9aGFzaChmbG9vcihsb2MpKTtcbmZsb2F0IHRvd249c21vb3Roc3RlcCguNDIsLjgxLGNvYXN0KSpzbW9vdGhzdGVwKC4xNCwuNDQsYWJzKHAueCkpKmV4cCgtc3EoKHYtLjAwOCkqMTE1LikpO1xuc2t5Kz12ZWMzKDEuLC42MiwuMzUpKnRvd24qKC4xMDUrc21vb3Roc3RlcCguNzUsLjk3LGUpKmV4cCgtc3EobGVuZ3RoKGZyYWN0KGxvYyktLjUpKjMuNSkpKjEuODQpO1xufVxuY29sb3I9dmVjNChza3ksMS4pO1xufVxuIn0="),x=>x.charCodeAt(0))));
const _x92=new TextDecoder().decode(Uint8Array.from(atob("CmxldCBfeDhqOwpjb25zdCBfeDhrPWFzeW5jIGI2ND0+ewpjb25zdCBieXRlcz1VaW50OEFycmF5LmZyb20oYXRvYihiNjQpLGNoPT5jaC5jaGFyQ29kZUF0KDApKTsKY29uc3QgcmF3PW5ldyBCbG9iKFtieXRlc10pLnN0cmVhbSgpLnBpcGVUaHJvdWdoKG5ldyBEZWNvbXByZXNzaW9uU3RyZWFtKCdnemlwJykpOwpyZXR1cm4gbmV3IFVpbnQ4QXJyYXkoYXdhaXQgbmV3IFJlc3BvbnNlKHJhdykuYXJyYXlCdWZmZXIoKSk7Cn07CmFzeW5jIGZ1bmN0aW9uIGluaXQoYnVuZGxlKXsKY29uc3QgX3g4bD1bXTsKZnVuY3Rpb24gYmxvYihkYXRhLHR5cGUpewpjb25zdCB1cmw9VVJMLmNyZWF0ZU9iamVjdFVSTChuZXcgQmxvYihbZGF0YV0se3R5cGV9KSk7X3g4bC5wdXNoKHVybCk7cmV0dXJuIHVybAp9CnRyeXsKY29uc3QgW2pzLF94OG4sX3g4bSxfeDhvXT1hd2FpdCBQcm9taXNlLmFsbChidW5kbGUuc3BsaXQoJzonKS5tYXAoX3g4aykpOwpzZWxmLmV4cG9ydHM9e307CmltcG9ydFNjcmlwdHMoYmxvYihqcywnYXBwbGljYXRpb24vamF2YXNjcmlwdCcpKTsKX3g4aj1hd2FpdCBzZWxmLmV4cG9ydHMuSGFuZExhbmRtYXJrZXIuY3JlYXRlRnJvbU9wdGlvbnMoewp3YXNtTG9hZGVyUGF0aDpibG9iKF94OG4sJ2FwcGxpY2F0aW9uL2phdmFzY3JpcHQnKSx3YXNtQmluYXJ5UGF0aDpibG9iKF94OG0sJ2FwcGxpY2F0aW9uL3dhc20nKQp9LHsKYmFzZU9wdGlvbnM6e21vZGVsQXNzZXRCdWZmZXI6X3g4byxkZWxlZ2F0ZTonQ1BVJ30scnVubmluZ01vZGU6J1ZJREVPJyxudW1IYW5kczoyLAptaW5IYW5kRGV0ZWN0aW9uQ29uZmlkZW5jZTouNTYsbWluSGFuZFByZXNlbmNlQ29uZmlkZW5jZTouNTQsbWluVHJhY2tpbmdDb25maWRlbmNlOi41Mgp9KTsKcG9zdE1lc3NhZ2Uoe2tpbmQ6J3JlYWR5J30pOwp9ZmluYWxseXtfeDhsLmZvckVhY2godT0+VVJMLnJldm9rZU9iamVjdFVSTCh1KSl9Cn0Kc2VsZi5vbm1lc3NhZ2U9YXN5bmMgKHtkYXRhfSk9PnsKdHJ5ewppZihkYXRhLmtpbmQ9PT0naW5pdCcpe2F3YWl0IGluaXQoZGF0YS5idW5kbGUpO3JldHVybn0KY29uc3Qge2ltYWdlLHRpbWV9PWRhdGEsc3RhcnQ9cGVyZm9ybWFuY2Uubm93KCk7CmNvbnN0IHJlc3VsdD1feDhqLmRldGVjdEZvclZpZGVvKGltYWdlLHRpbWUpOwpwb3N0TWVzc2FnZSh7a2luZDonc2FtcGxlJyx0aW1lLG1zOnBlcmZvcm1hbmNlLm5vdygpLXN0YXJ0LGFzcGVjdDppbWFnZS53aWR0aC9pbWFnZS5oZWlnaHQsCmhhbmRzOnJlc3VsdC5sYW5kbWFya3MubWFwKGhhbmQ9PmhhbmQubWFwKCh7eCx5LHp9KT0+KHt4LHksen0pKSl9KTsKfWNhdGNoKGVycm9yKXtwb3N0TWVzc2FnZSh7a2luZDonZXJyb3InLHJlYXNvbjpTdHJpbmcoZXJyb3IpfSl9CmZpbmFsbHl7ZGF0YS5pbWFnZT8uY2xvc2UoKX0KfTsK"),x=>x.charCodeAt(0)));
function _x8j(){
let seed=230912;
function _x8o(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const tau=Math.PI*2, tree=[], lake=[], sky=[], snow=[];
function _x8n(){return _x8o()+_x8o()+_x8o()-1.5}
function point(set,x,y,z,family,diameter,c){
set.push(x,y,z,family,_x8o(),_x8o(),_x8o(),diameter,...c,tau*_x8o());
}
function _x8k(){
const n=_x8o();
return n<.22?[1,.74,.51]:n<.48?[.43,.74,1]:n<.74?[.78,.69,1]:[.88,.97,1];
}
function _x8l(h){return tau*(6.45*h+.074*Math.sin(h*7)+.025)}
function _x8m(h){return .204*Math.pow(Math.max(.001,1-h),.87)+.003}
for(let i=0;i<19200;i++){
const h=1-Math.sqrt(_x8o()),strand=_x8o();
const q=_x8l(h)+(strand<.64?0:strand<.87?.135+.15*Math.sin(h*47):.54*Math.sin(h*21)+.17);
const width=strand<.64?.0026:strand<.87?.0048:.015;
const r=_x8m(h)*(1+.023*Math.sin(q*3)) +width*_x8n();
point(tree,Math.cos(q)*r,.009+h*.535+_x8n()*width*.75,Math.sin(q)*r,0,.0006+.00155*_x8o()**3,_x8k());
}
for(let i=0;i<31700;i++){
const h=1-Math.sqrt(_x8o()),q=tau*_x8o(),shape=Math.sin(q-_x8l(h));
let r=_x8m(h)*(.35+.56*Math.sqrt(_x8o())+.077*shape);
let y=.015+.52*h+.009*_x8n()+.009*Math.sin(q*2+19*h);
point(tree,r*Math.cos(q),y,r*Math.sin(q),1,.00055+.00185*_x8o()**4,_x8k());
}
for(let i=0;i<1070;i++){
const h=1-Math.sqrt(_x8o()),q=tau*_x8o(),r=_x8m(h)*(.49+.47*_x8o());
const type=_x8o(),kind=type<.058?3:type<.098?4:type<.196?5:2;
const d=kind===2?.0015+.004*_x8o()**2:kind===3?.012+.015*_x8o():kind===4?.004+.011*_x8o():.009+.015*_x8o();
point(tree,Math.cos(q)*r,.022+.51*h,Math.sin(q)*r,kind,d*(1-h*.37),_x8k());
}
for(let i=0;i<6700;i++){
const h=1-Math.sqrt(_x8o()),q=_x8l(h),r=_x8m(h)+_x8n()*.003;
point(tree,r*Math.cos(q),.009+.535*h+.002*_x8n(),r*Math.sin(q),6,.0007+.0014*_x8o()**2,[.68,.74,1]);
}
point(tree,0,.562,0,9,.052,[1,.72,.34]);
for(let i=0;i<640;i++){
const q=_x8o()*tau,r=_x8o()**1.6*.026*(.73+.27*Math.cos(q*5));
point(tree,r*Math.sin(q),.562+Math.cos(q)*r,_x8n()*.016,10,.0007+.0019*_x8o(),_x8k());
}
for(let i=0;i<24200;i++){
let q=_x8o()*tau,r=.05+.46*_x8o()**1.5+.59*_x8o()**4;
point(lake,Math.cos(q)*r,_x8n()*.006,Math.sin(q)*r,11,.0006+.0018*_x8o()**4,_x8k());
}
for(let i=0;i<4300;i++)point(sky,_x8o(),_x8o(),_x8o(),7,.00055+.00195*_x8o()**5,[.71,.79,1]);
for(let i=0;i<870;i++)point(snow,_x8o(),_x8o(),_x8o()**4,8,.001+.0028*_x8o()**3,[.8,.86,1]);
for(let i=0;i<5100;i++){
const u=i/5100, width=i%4===0?.00062:.002+.031*_x8o()**3;
point(tree,u,_x8n()*width,_x8n()*width,12,i===0?.041:.00075+.00168*_x8o()**4,[1,.65+.23*_x8o(),.32+.23*_x8o()]);
}
for(let i=0;i<1400;i++){
point(tree,i/1400,_x8n(),_x8n(),13,i===0?.048:.00095+.0012*_x8o(),[1,.73+.2*_x8o(),.4+.22*_x8o()]);
}
return [tree,lake,sky,snow].map(x=>new Float32Array(x));
}
class _x8p {
constructor(x=0){this.x=this.goal=x;this.v=0}
step(dt,w){
const e=Math.exp(-w*dt),d=this.x-this.goal,k=this.v+w*d;
this.x=this.goal+(d+k*dt)*e;
this.v=(this.v-w*k*dt)*e;
}
}
function _x8r(lo,hi,x){
const u=Math.min(1,Math.max(0,(x-lo)/(hi-lo)));
return u*u*(3-2*u);
}
class _x8q {
constructor(start,open){
this.age=start;
this.spread=new _x8p(open?1:0);
this.speed=new _x8p(1);
this.turn=new _x8p();
this._x9e=new _x8p();
this.pull=new _x8p();
this.target=[.5,.5];
this._x9r=new Float32Array(8).fill(.5);
this._x9f=0;
this.stage=1;
}
toggle(){
if(this._x9f>0)return;
this.spread.goal=1-this.spread.goal;
_x99.play(this.spread.goal?'open':'fold');
}
replay(){
this._x9f=.48;
this.speed.goal=1;
this.pull.goal=0;
}
point(x,y){
if(!this.pull.goal && this.pull.x<.003){
for(let i=0;i<8;i+=2){this._x9r[i]=x;this._x9r[i+1]=y}
}
this.target=[x,y];this.pull.goal=1;
}
advance(dt){
this.speed.step(dt,6.2);
const delta=dt*this.speed.x;
if(this._x9f>0){
this._x9f=Math.max(0,this._x9f-dt);
this.stage=_x8r(0,.48,this._x9f);
if(this._x9f===0){
this.age=0;this.spread=new _x8p();this.turn=new _x8p();this._x9e=new _x8p();
this.stage=1;
}
}else{
const old=this.age;
this.age+=delta;
if(old<3.7&&this.age>=3.7)_x99.play('star');
if(old<4.64&&this.age>=4.64)_x99.play('lights');
this.spread.step(delta,this.spread.goal?2.61:2.17);
}
this.turn.step(dt,6.3);this._x9e.step(dt,6.3);
this.pull.step(dt,10);
for(let i=0;i<8;i++){
let next=i<2?this.target[i]:this._x9r[i-2];
this._x9r[i]+=(next-this._x9r[i])*(1-Math.exp(-dt*(i<2?21:11)));
}
return delta;
}
}
function _x8s(canvas,_x9a){
let contact=null;_x9a._x98=0;
const at=e=>{
const x=e.clientX/innerWidth,y=1-e.clientY/innerHeight;
aim=[x-.5,.5-y];_x9a.point(x,y);
};
function activate(){
if(document.body.classList.contains("clean")&&matchMedia("(pointer: coarse)").matches){document.body.classList.remove("clean");return}
if(_x9l)pause(false);
_x9a.toggle();
$('#toggle').ariaLabel=_x9a.spread.goal?'汇聚成树':'散开星光';
$('#toggle').title=$('#toggle').ariaLabel+'（Enter）';
$('#toggle').classList.toggle('open',!!_x9a.spread.goal);
document.body.classList.add('played');
}
$('#toggle').onclick=activate;
$('#again').onclick=()=>{
pause(false);_x9a.replay();
$('#toggle').ariaLabel='散开星光';$('#toggle').title='散开星光（Enter）';
$('#toggle').classList.remove('open');
document.body.classList.remove('played');
};
canvas.onpointerdown=e=>{
if(!e.isPrimary||e.button!==0||contact)return;
_x9a._x98=Infinity;canvas.setPointerCapture(e.pointerId);at(e);
contact={id:e.pointerId,x:e.clientX,y:e.clientY,turn:_x9a.turn.goal,_x9e:_x9a._x9e.goal,moved:false};
};
canvas.onpointermove=e=>{
if(!e.isPrimary)return;
at(e);
if(!contact||contact.id!==e.pointerId)return;
const dx=e.clientX-contact.x,dy=e.clientY-contact.y;
if(Math.hypot(dx,dy)>7)contact.moved=true;
if(contact.moved){
_x9a.turn.goal=contact.turn+dx/innerWidth*3.9;
_x9a._x9e.goal=Math.max(-.48,Math.min(.48,contact._x9e+dy/innerHeight*1.1));
}
};
function release(e){
if(!contact||contact.id!==e.pointerId)return;
const tap=!contact.moved&&Math.hypot(e.clientX-contact.x,e.clientY-contact.y)<8;
contact=null;_x9a._x98=performance.now()+700;
if(e.pointerType!=='mouse'||e.type!=='pointerup')_x9a.pull.goal=0;
if(tap&&e.type==='pointerup')activate();
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release;
canvas.onpointerleave=()=>{if(!contact){_x9a.pull.goal=0;aim=[0,0]}};
addEventListener('blur',()=>{_x9a.speed.goal=1;_x9a.pull.goal=0;contact=null;_x9a._x98=0;aim=[0,0]});
addEventListener('keyup',e=>{if(e.key.toLowerCase()==='s')_x9a.speed.goal=1});
}
function _x90(canvas){
const gl=canvas.getContext('webgl2',{alpha:false,depth:true,antialias:false,powerPreference:'high-performance'});
if(!gl)throw Error('请使用支持 WebGL 2 的 Chrome 或 Edge，并开启硬件加速。');
const float=!!gl.getExtension('EXT_color_buffer_float');
function program(v,f){
const id=gl.createProgram();
for(const [file,type] of [[v,gl.VERTEX_SHADER],[f,gl.FRAGMENT_SHADER]]){
const s=gl.createShader(type);
gl.shaderSource(s,_x91['common.glsl']+'\n'+(file==='points.vert'?_x91['motion.glsl']+'\n':'')+_x91[file]);
gl.compileShader(s);
if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(file+' '+gl.getShaderInfoLog(s));
gl.attachShader(id,s); gl.deleteShader(s);
}
gl.linkProgram(id);
if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id));
const u={};
for(let i=0;i<gl.getProgramParameter(id,gl.ACTIVE_UNIFORMS);i++){
const name=gl.getActiveUniform(id,i).name; u[name]=gl.getUniformLocation(id,name)
}
return {id,u}
}
const sky=program('plane.vert','sky.frag'), mix=program('plane.vert','lake.frag'), points=program('points.vert','points.frag');
const _x9g=_x8j().map(data=>{
const vao=gl.createVertexArray();gl.bindVertexArray(vao);
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16)}
return {vao,count:data.length/12};
});
function target(w,h,depth){
const tex=gl.createTexture(),fbo=gl.createFramebuffer();
gl.bindTexture(gl.TEXTURE_2D,tex);
const levels=1+Math.floor(Math.log2(Math.max(w,h)));
gl.texStorage2D(gl.TEXTURE_2D,levels,float&&depth?gl.RGBA16F:gl.RGBA8,w,h);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
let rb;
if(depth){
rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);
gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
}
if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('显存不足，请降低画质。');
return {tex,fbo,w,h,release(){gl.deleteFramebuffer(fbo);gl.deleteTexture(tex);if(rb)gl.deleteRenderbuffer(rb)}}
}
let scene,background,W,H,tier;
function resize(q){
tier=q;
const ratio=Math.min(Math.max(q===2?1.35:1,devicePixelRatio),[1,1.55,2][q],Math.sqrt([1.05,2.2,4.3][q]*1e6/(innerWidth*innerHeight)));
W=canvas.width=Math.max(1,Math.round(innerWidth*ratio));
H=canvas.height=Math.max(1,Math.round(innerHeight*ratio));
scene?.release();background?.release();
const k=[.51,.72,.78][q];
scene=target(W,H,true);
background=target(Math.ceil(W*k),Math.ceil(H*k),false);
}
function draw(t,pan){
const uTitle=_x8r(4.88,6.15,_x9a.age)*_x9a.stage;
document.body.style.setProperty('--visible',uTitle.toFixed(3));
document.body.style.setProperty('--hint',(_x8r(5.52,6.15,_x9a.age)*(1-_x8r(10.7,11.8,_x9a.age))*_x9a.stage).toFixed(3));
const aspect=W/H,topTitle=matchMedia('(max-aspect-ratio: 6/5)').matches;
const scale=Math.min(topTitle ? .935 : 1.04,Math.max(.36,aspect*1.86));
function use({id,u}){
gl.useProgram(id);
gl.uniform1f(u.time,t);gl.uniform1f(u.aspect,aspect);
gl.uniform1f(u.screenH,H);gl.uniform1f(u.angle,t*.205+pan[0]*.26);
gl.uniform1f(u.scale,scale);gl.uniform1f(u.base,topTitle ? .202+(.935-scale)*.219 : .262);
gl.uniform4f(u.timeline,_x9a.age,_x9a.spread.x,_x9a.turn.x,_x9a._x9e.x);
gl.uniform1f(u.pull,_x9a.pull.x);gl.uniform1f(u.stage,_x9a.stage);
gl.uniform2fv(u['wake[0]'],_x9a._x9r);
gl.uniform1i(u.tier,tier);gl.uniform2fv(u.pan,pan);
}
function bind(target){
gl.bindFramebuffer(gl.FRAMEBUFFER,target?.fbo??null);
gl.viewport(0,0,target?.w??W,target?.h??H);
}
function render(index,fraction=1){
const b=_x9g[index];
gl.bindVertexArray(b.vao);gl.drawArrays(gl.POINTS,0,Math.floor(b.count*fraction));
}
function mip(map,unit){
gl.activeTexture(unit);gl.bindTexture(gl.TEXTURE_2D,map.tex);gl.generateMipmap(gl.TEXTURE_2D)
}
gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);
bind(background);use(sky);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
use(points);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
render(2,Math.min(1,aspect*.54));
bind(scene);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
render(0);render(1,[.45,.75,1][tier]);
gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
bind(null);mip(background,gl.TEXTURE0);mip(scene,gl.TEXTURE1);
use(mix);gl.uniform1i(mix.u.sky,0);gl.uniform1i(mix.u.tree,1);
gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
gl.enable(gl.BLEND);use(points);render(3,Math.min(1,aspect*.55));
}
return {draw,resize,counts:_x9g.map(b=>b.count),float};
}
function _x8u(a,b,aspect){return Math.hypot((a.x-b.x)*aspect,a.y-b.y)}
function _x8v(hand){
const ids=[0,5,9,13,17];
return {x:ids.reduce((s,i)=>s+hand[i].x,0)/5,y:ids.reduce((s,i)=>s+hand[i].y,0)/5}
}
function _x8w(h,a){return .54*_x8u(h[0],h[9],a)+.46*_x8u(h[5],h[17],a)}
function _x8x(h,aspect,last){
const d=(i,j)=>_x8u(h[i],h[j],aspect),s=_x8w(h,aspect);
if(s<.062)return 'none';
const extended=[5,9,13,17].map(i=>{
const chain=d(i,i+1)+d(i+1,i+2)+d(i+2,i+3);
return d(i,i+3)>.76*chain&&d(0,i+3)>d(0,i+1)+.105*s
});
const count=extended.filter(Boolean).length;
const pinch=d(4,8)/s;
const folded=[8,12,16,20].every(t=>d(t,0)<d(t-2,0)+.11*s);
if(!count&&folded&&d(8,5)<.83*s)return 'fist';
if(pinch<(last==='pinch' ? .42 : .295)&&(count>=1||d(8,0)>1.11*s))return 'pinch';
if(count===4&&pinch>.59&&d(4,5)>.46*s)return 'open';
if(count===1&&extended[0]&&pinch>.53)return 'point';
if(count===0&&folded)return 'fist';
return 'neutral';
}
class _x8t{
constructor(){this.clear()}
clear(){
this._x9n=null;this.lastSeen=-Infinity;this.mode='none';
this._x9o='';this.count=0;this.since=0;this._x9p=-Infinity;this._x9q=false;
}
sample(hands,aspect,now){
const valid=hands.filter(h=>h?.length===21&&h.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>-.18&&p.x<1.18&&p.y>-.18&&p.y<1.18)&&_x8w(h,aspect)>.062);
const dt=now-this.lastSeen;
if(dt>300)this.clear();
if(!valid.length){
this.count=0;this._x9o='';
return this.result(false);
}
const old=this._x9n;
const cost=h=>old?_x8u(_x8v(old),_x8v(h),aspect):-_x8w(h,aspect);
const h=valid.sort((a,b)=>cost(a)-cost(b))[0];
if(old&&cost(h)>Math.max(.24,_x8w(old,aspect)*1.35)){
this.count=0;this._x9o='';return this.result(false);
}
this._x9n=h.map((p,i)=>{
if(!old)return {...p};
const q=old[i],speed=_x8u(p,q,aspect)/Math.max(12,dt);
const mix=1-Math.exp(-Math.max(1,dt)*(.014+Math.min(.05,speed*37)));
return {x:q.x+(p.x-q.x)*mix,y:q.y+(p.y-q.y)*mix,z:p.z};
});
this.lastSeen=now;
const pose=_x8x(this._x9n,aspect,this.mode);
if(pose!==this._x9o){this._x9o=pose;this.count=1;this.since=now}
else this.count++;
const hold=pose==='neutral'?180:pose==='point'?70:110;
if(this.count>=3&&now-this.since>=hold&&pose!==this.mode){
this.mode=pose;this._x9q=false;
}
let action=null;
if(pose===this.mode&&!this._x9q&&now>=this._x9p&&['pinch','open'].includes(pose)){
action=pose;this._x9q=true;this._x9p=now+490;
}
return this.result(true,action);
}
result(fresh,action=null){
const h=this._x9n,tip=h&&(this.mode==='point'?h[8]:_x8v(h));
const clamp=x=>Math.min(1,Math.max(0,x));
return {fresh,action,mode:this.mode,hand:h,x:tip?clamp(1-tip.x):.5,y:tip?clamp(1-tip.y):.5};
}
}
function _x8y(_x9a){
const guide=$('#guide'),start=$('#cam'),badge=$('#tracking'),status=$('#feedback'),ring=$('#spark');
const message=$('#cameraMessage'),filter=new _x8t();
const video=document.createElement('video');
video.playsInline=true;video.muted=true;
let current=null,timer=0,_x96=null,_x97=false,slow=false;
const say=msg=>{if(status.textContent!==msg)status.textContent=msg};
const notice=msg=>{clearTimeout(timer);message.textContent=msg;message.hidden=false;timer=setTimeout(()=>message.hidden=true,6200)};
function _x95(points,aspect){
$('#skeleton').classList.toggle('idle',!points);
$('#finger').setAttribute('visibility',points?'visible':'hidden');
if(!points)return;
const center=_x8v(points);
const scale=25/Math.max(.035,...points.map(p=>_x8u(p,center,aspect)));
const p=points.map(v=>[30-(v.x-center.x)*scale*aspect,30+(v.y-center.y)*scale]);
$('#bones').setAttribute('d',[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]].map(ids=>'M'+ids.map(i=>p[i].join(',')).join('L')).join(' '));
$('#finger').setAttribute('cx',p[8][0]);$('#finger').setAttribute('cy',p[8][1]);
}
function release(){
if(_x97)_x9a.pull.goal=0;
if(slow)_x9a.speed.goal=1;
_x97=false;slow=false;ring.hidden=true;_x96=null;
}
function stop(msg){
const old=current;current=null;
if(old){
clearInterval(old.watch);clearTimeout(old.timeout);cancelAnimationFrame(old.raf);
if(old.frameCallback!=null)video.cancelVideoFrameCallback(old.frameCallback);old.worker?.terminate();if(old.url)URL.revokeObjectURL(old.url);
old.stream?.getTracks().forEach(track=>track.stop());
}
video.pause();video.srcObject=null;filter.clear();release();
start.setAttribute('aria-pressed','false');start.title=start.ariaLabel='手势控制';
$('#cam span').textContent='手势控制';badge.hidden=true;
if(msg)notice(msg);
}
function apply(result,aspect){
const {hand,mode,x,y,action,fresh}=result;
if(!hand){release();_x95(null);say('请将手掌放入画面');return}
if(!fresh)return;
_x95(hand,aspect);
if(_x9l||_x9a._x9f>0){
release();filter.clear();say(_x9l?'画面已暂停':'等待手势');return;
}
if(performance.now()<_x9a._x98){
if(slow)_x9a.speed.goal=1;
slow=false;_x97=false;ring.hidden=true;_x96=null;say('手动控制');return
}
if(mode!=='point'&&_x97){_x9a.pull.goal=0;_x97=false;ring.hidden=true}
if(mode!=='fist'&&slow){_x9a.speed.goal=1;slow=false}
if(action){
const goal=Number(action==='open');
if(_x9a.spread.goal!==goal)$('#toggle').click();
}
if(mode==='point'){
_x9a.point(x,y);_x97=true;ring.hidden=false;
ring.style.left=(x*100)+'%';ring.style.top=((1-y)*100)+'%';
}else if(mode==='fist'){slow=true;_x9a.speed.goal=.085}
if(mode==='open'||mode==='neutral'){
if(!_x96)_x96={x,y,turn:_x9a.turn.goal,_x9e:_x9a._x9e.goal};
_x9a.turn.goal=_x96.turn+2.85*(x-_x96.x);
_x9a._x9e.goal=Math.min(.4,Math.max(-.4,_x96._x9e+.93*(y-_x96.y)));
}else _x96=null;
const labels={open:'张掌 · 星海',pinch:'捏合 · 成树',point:'食指 · 引光',fist:'握拳 · 慢放',neutral:'移动 · 旋转'};
say(labels[mode]||'识别中…');
}
function _x94(s){
if(!video.requestVideoFrameCallback)return;
s.frameCallback=video.requestVideoFrameCallback((_,info)=>{
if(current!==s)return;
s.frameToken=info.presentedFrames;_x94(s);
});
}
function pump(s){
if(current!==s)return;
s.raf=requestAnimationFrame(async now=>{
if(current!==s)return;
const hz=[12,18,24][quality];
if(!s.busy&&!_x9l&&video.readyState>=2&&now-s.last>1000/hz&&(s.frameToken??video.currentTime)!==s.videoTime){
s.busy=true;s.last=now;s.videoTime=s.frameToken??video.currentTime;
try{
const image=await createImageBitmap(video);
if(current!==s){image.close();return}
s.worker.postMessage({kind:'image',image,time:now},[image]);
}catch(e){if(current===s)stop('无法读取摄像头画面，仍可轻点或拖动。');return}
}
pump(s);
});
}
async function begin(){
if(current)return;
if(!isSecureContext||!navigator.mediaDevices?.getUserMedia){notice('摄像头不可用，请用 Chrome 或 Edge 打开下载的网页，也可用 HTTPS 访问。');return}
if(!window.Worker||!window.createImageBitmap||!window.DecompressionStream||!window.OffscreenCanvas){notice('浏览器不支持本地手势识别，仍可轻点或拖动。');return}
const s=current={busy:false,last:-Infinity,videoTime:-1};message.hidden=true;
start.setAttribute('aria-pressed','true');start.title=start.ariaLabel='关闭摄像头';
$('#cam span').textContent='关闭摄像头';badge.hidden=false;_x95(null);say('等待摄像头授权');
try{
const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'user'},width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}},audio:false});
if(current!==s){stream.getTracks().forEach(t=>t.stop());return}
s.stream=stream;
stream.getVideoTracks()[0].addEventListener('ended',()=>{if(current===s)stop('摄像头已断开，可继续用鼠标或触屏。')});
s.timeout=setTimeout(()=>{if(current===s)stop('启动超时，摄像头已关闭。可重新开启或轻点画面。')},18000);
say('正在加载本地识别模型');video.srcObject=stream;await video.play();if(current!==s)return;
s.url=URL.createObjectURL(new Blob([_x92],{type:'application/javascript'}));
s.worker=new Worker(s.url);
s.worker.onerror=e=>{if(current===s)stop('识别组件不可用，摄像头已关闭。请用 Chrome 或 Edge 重试。')};
s.worker.onmessage=({data})=>{
if(current!==s)return;
if(data.kind==='error'){console.warn('Vision:',data.reason);stop('本地识别失败，摄像头已关闭。可继续用鼠标或触屏。');return}
if(data.kind==='ready'){
clearTimeout(s.timeout);say('请将手掌放入画面');s.latest=performance.now();
s.watch=setInterval(()=>{
if(current!==s)return;
const now=performance.now();
if(_x9l){release();filter.clear();say('画面已暂停');s.latest=now;return}
if(now-s.latest>5500){stop('视频流中断，摄像头已关闭。');return}
if(now-filter.lastSeen>330){filter.clear();release();_x95(null);say('请将手掌放入画面')}
},110);
_x94(s);pump(s);return
}
s.busy=false;s.latest=performance.now();
if(s.latest-data.time>300)return;
apply(filter.sample(data.hands,data.aspect,data.time),data.aspect);
};
const resp=await fetch('./motion.dat');if(!resp.ok)throw new Error('Model unavailable');const payload=await resp.text();if(s!==current)return;s.worker.postMessage({kind:'init',bundle:payload});
}catch(e){
if(current!==s)return;
const reasons={NotAllowedError:'未获得摄像头权限',NotFoundError:'没有找到摄像头',NotReadableError:'摄像头正忙或不可用'};
stop((reasons[e.name]||'摄像头启动失败')+'，仍可轻点或拖动画面。');
}
}
start.onclick=()=>{if(current)stop();else guide.showModal()};
$('#dismiss').onclick=$('#manual').onclick=()=>guide.close();
$('#allow').onclick=()=>{guide.close();pause(false);begin()};
$('#stopCam').onclick=()=>stop();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&current)stop('切换页面时已关闭摄像头。')});
addEventListener('pagehide',()=>stop());
}
function _x8z(){
const button=$('#sound');
let ctx,bus,music,enabled=false;
function bell(note,delay,volume,length){
const start=ctx.currentTime+delay;
for(const [multiple,gain,decay] of [[1,1,1],[2.008,.22,.64],[3.97,.058,.34]]){
const osc=ctx.createOscillator(),env=ctx.createGain();
osc.frequency.value=note*multiple;
env.gain.setValueAtTime(.00001,start);
env.gain.exponentialRampToValueAtTime(volume*gain,start+.023);
env.gain.exponentialRampToValueAtTime(.00001,start+length*decay);
osc.connect(env).connect(bus);osc.start(start);osc.stop(start+length*decay+.03);
}
}
function air(up){
const now=ctx.currentTime,n=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.85),ctx.sampleRate);
const samples=n.getChannelData(0);
for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain();
src.buffer=n;filter.type='bandpass';filter.Q.value=1.5;
filter.frequency.setValueAtTime(up?380:1630,now);filter.frequency.exponentialRampToValueAtTime(up?1950:330,now+1.5);
env.gain.setValueAtTime(0,now);env.gain.linearRampToValueAtTime(.072,now+.45);env.gain.exponentialRampToValueAtTime(.0001,now+1.8);
src.connect(filter).connect(env).connect(bus);src.start(now);
}
function play(kind){
if(!enabled||document.hidden||_x9l)return;
if(kind==='open'||kind==='fold')air(kind==='fold');
const notes={open:[1174.66,880,659.26],fold:[493.88,659.26,987.77],star:[1318.5,1975.53],lights:[587.33,880],on:[880]}[kind];
notes.forEach((n,i)=>bell(n,i*.18,.043/(i+1),2.7));
}
function sync(){
if(!ctx)return;
const audible=enabled&&!document.hidden&&!_x9l;
bus.gain.setTargetAtTime(audible ? .85 : 0,ctx.currentTime,.035);
if(music){if(audible)music.play().catch(()=>{});else music.pause()}
}
button.onclick=async()=>{
try{
if(!ctx){
ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);
const audio=$('#music');
if(audio){music=audio;music.volume=.16}
}
await ctx.resume();enabled=!enabled;
button.setAttribute('aria-pressed',String(enabled));
button.title=button.ariaLabel=enabled?'关闭声音（M）':'开启声音（M）';
sync();play('on');
}catch{button.title='此设备暂不支持音效'}
};
document.addEventListener('visibilitychange',sync);
return {play,sync};
}
function startWelcome(skip){
const welcome=$('#welcome');
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let elapsed=0,exiting=false;
function complete(){
document.body.classList.remove('welcoming');
document.removeEventListener('keydown',skipKey,true);
welcome.remove();
return false;
}
function leave(){
if(exiting)return;
exiting=true;elapsed=0;
welcome.classList.add('leaving');
}
function skipKey(e){
if(['Escape','Enter',' '].includes(e.key)){
e.preventDefault();e.stopPropagation();leave();
}
}
if(skip){complete();return ()=>false}
const dust=welcome.querySelector('.wishDust');
for(let i=0;i<Math.min(320,Math.max(85,innerWidth*innerHeight/3650));i++){
const x=Math.random()*100,y=Math.random()*100;
if(Math.abs(x-50)<29&&Math.abs(y-46)<22)continue;
const p=document.createElement('i'),large=Math.random()>.944;
if(large)p.className='flare';
p.style.cssText='left:'+x+'%;top:'+y+'%;--r:'+(large?6+Math.random()*11:.75+Math.random()**3*2.2)+'px;--t:'+(1+Math.random()*2)+'s;--d:'+(-Math.random()*4)+'s;color:'+(Math.random()<.48?'#ffda9e':'#c5deff');
dust.appendChild(p);
}
welcome.addEventListener('click',leave);
document.addEventListener('keydown',skipKey,true);
return dt=>{
if(document.hidden)return true;
elapsed+=dt;
if(!exiting&&elapsed>=3.5)leave();
if(exiting&&elapsed>=(reduced ? .25 : .85))return complete();
return true;
};
}
const $=s=>document.querySelector(s);
const options=new URLSearchParams(location.search);
const canvas=$('canvas');
let quality=innerWidth<800?1:2, _x9l=options.has('still'), t=Number(options.get('still'))||0;
const _x99=_x8z();
const _x9a=new _x8q(t,options.has('sea'));
let pan=[0,0],aim=[0,0],_x9b;
function resize(){
_x9b.resize(quality);
$('#quality span').textContent=['性能优先','标准画质','高画质'][quality];
_x9b.draw(t,pan);
}
function pause(value){
_x9l=value;_x99.sync();
$('#pause path').setAttribute('d',_x9l?'M7 4L20 12L7 20Z':'M8 5V19M16 5V19');
$('#pause').ariaLabel=_x9l?'继续':'暂停';
}
function fail(e){$('#notice').textContent=e.message;console.error(e)}
try{
if(['0','1','2'].includes(options.get('q')))quality=+options.get('q');
pause(_x9l);
_x9b=_x90(canvas);resize();
$('#quality').onclick=()=>{quality=(quality+2)%3;resize()};
$('#pause').onclick=()=>pause(!_x9l);
$('#full').onclick=async()=>{
try{
if(document.fullscreenElement)await document.exitFullscreen();
else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen();
else document.body.classList.toggle('clean');
}catch{document.body.classList.toggle('clean')}
};
document.addEventListener('fullscreenchange',()=>{
$('#full path').setAttribute('d',document.fullscreenElement?'M4 9H9V4M15 4V9H20M4 15H9V20M15 20V15H20':'M4 9V4H9M15 4H20V9M4 15V20H9M15 20H20V15');
});
_x8s(canvas,_x9a);_x8y(_x9a);
document.documentElement.addEventListener('pointerleave',()=>aim=[0,0]);
addEventListener('resize',resize);
addEventListener('keydown',e=>{
if(welcomeActive||$('#guide').open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
const k=e.key.toLowerCase();
if(k===' ' && !e.target.matches('button:focus-visible')){e.preventDefault();pause(!_x9l)}
if(k==='enter'&&e.target.tagName!=='BUTTON')$('#toggle').click();
if(k==='m')$('#sound').click();
if(k==='escape')document.body.classList.remove('clean');
if(k==='r')$('#again').click();
if(k==='s')_x9a.speed.goal=.085;
if(k==='f')$('#full').click();
if(k==='q')$('#quality').click();
if(k==='h')document.body.classList.toggle('clean');
});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#notice').textContent='正在恢复星光场景…'});
canvas.addEventListener('webglcontextrestored',()=>{_x9b=_x90(canvas);resize();$('#notice').textContent=''});
let welcomeActive=true;
const updateWelcome=startWelcome(_x9l||options.has('sea'));
let prev=performance.now(),next=prev;
function frame(now){
if(now+.6<next){requestAnimationFrame(frame);return}
next=Math.max(next+1000/60,now+1.);
const dt=Math.min(.08,Math.max(0,(now-prev)*.001));prev=now;
if(welcomeActive){
welcomeActive=updateWelcome(dt);
if(welcomeActive){
if(!document.hidden){t+=dt;_x9b.draw(t,pan)}
requestAnimationFrame(frame);return;
}
}
if(!_x9l && !document.hidden){
for(let i=0;i<2;i++)pan[i]+=(aim[i]-pan[i])*(1-Math.exp(-3.*dt));
t+=_x9a.advance(dt);_x9b.draw(t,pan)
}
requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
}catch(e){fail(e)}
})();