window.addEventListener('hashchange',()=>{
                let id=location.hash.substring(1)
                if(id==='about'){
                    document.body.style.backgroundColor="#a14a76"
                }
                else if(id==='services'){
                    document.body.style.backgroundColor="#98ff98"
                }
                else if(id==='projects'){
                    document.body.style.backgroundColor="#f7b32b"
                }
                else if(id==="careers"){
                    document.body.style.backgroundColor="#ff7f50"
                }
               
                else if(id==="portfolio"){
                    document.body.style.backgroundColor="#136f63"
                }
                else if(id==="contact"){
                    document.body.style.backgroundColor="#ffc0cb"
                }
                else{
                    document.body.style.backgroundColor="#fedc97"
                }
            })

            document.addEventListener("DOMContentLoaded",()=>{
                let sections=document.querySelectorAll(".content-section")

                let sectionColors={
                    home:"#fedc97",
                    about:"#a14a76",
                    services:"#98ff98",
                    projects:"#f7b32b",
                    careers:"#ff7f50",
                    portfolio:"#136f63",
                    contact:"#ffc0cb"
                }

                function onScroll(){
                    let currentSection=document.getElementById("home")
                    sections.forEach(section=>{
                        let rect=section.getBoundingClientRect()
                        if(rect.top<=window.innerHeight/2 && rect.bottom>=window.innerHeight/2){
                            currentSection=section
                        }
                    })

                    if(currentSection){
                        let id=currentSection.id
                        document.body.style.backgroundColor=sectionColors[id] || ""
                    }
                }

                window.addEventListener("scroll", onScroll)
                onScroll()
            })
