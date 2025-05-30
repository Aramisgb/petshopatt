import Image from "next/image"
import about1Img from '../../../public/about-1.png'
import about2Img from '../../../public/about-2.png'
import { Check, MapPin } from "lucide-react"
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr"
export function About() {
   return (
    <section className="bg-[#FDF6ec] py-16">
        <div className="container px-4 mx-auto">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div className="relative"data-aos="fade-up-right"  data-aos-delay="600">

<div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
    <Image
    src={about1Img}
    alt="Foto do Cachorro"
    fill
    quality={100}
    className="object-cover hover:scale-110 duration-300"
    priority
    
    />
</div>
<div className="absolute w-40 h-40 right-4 -bottom-8 border-4
overflow-hidden rounded-1g border-white">
    <Image
    src={about2Img}
    alt="Foto do Cachorro 2"
    fill
    quality={100}           
    priority
    
    />
    </div>
</div>

<div className="space-y-6 mt-10" data-aos="fade-up-left" data-aos-delay="500">
    <h2 className="text-4xl font-bold">SOBRE</h2>

    <p>
    Fundada em 2024, a Petshop Xampp nasceu com o compromisso de oferecer o melhor cuidado e carinho para os animais, proporcionando tranquilidade para os tutores. 
    Localizada em um ambiente acolhedor e seguro, nossa loja oferece serviços de banho e tosa de alta qualidade, além de uma ampla variedade de acessórios para pets.
    Nosso principal objetivo é garantir que seu pet se sinta confortável e bem tratado em todas as etapas, seja durante o banho e tosa ou ao escolher o melhor acessório para seu dia a dia. 
    Com profissionais qualificados e apaixonados por animais, nossos serviços são pensados para atender às necessidades individuais de cada pet, com a segurança e o bem-estar sempre em primeiro lugar.
    Além disso, entendemos a importância de um ambiente seguro e confiável para a hospedagem do seu melhor amigo. Ao escolher o Petshop Xampp, você pode ter a certeza de que seu pet estará em boas mãos. Nosso espaço foi cuidadosamente planejado para garantir conforto, higiene e cuidados especiais, criando uma experiência única e tranquila tanto para os pets quanto para seus tutores.

    </p>
    <ul className="space-y-4">
        <li className="flex items-center gap-2">
        <Check className="text-red-500"/>
        Qualidade acima de tudo.
        </li>
        <li className="flex items-center gap-2">
        <Check className="text-red-500"/>
        Melhor Petshop da Região.
        </li>
        <li className="flex items-center gap-2">
        <Check className="text-red-500"/>
        Deixando seu Pet nas mãos certas.
        </li>

    </ul>
<div className="flex gap-2">
            <a              target="_blank"
                            href={"https://wa.me/5516996293813?text= Olá, vim pelo site e gostaria de mais informações"}
        className="bg-green-500 text-white flex items-center justify-center w-fit gap-2 px-4 py-2
        rounded-md"
        >
     <WhatsappLogo className="w-5 h-5 text-white"/>
        Contato via Whatsapp
    </a>
    <a href="#"
        className="bg-[#FF7043] text-white flex items-center justify-center w-fit gap-2 px-4 py-2
        rounded-md"
        >
     <MapPin className="w-5 h-5 text-white"/>
        Endereço da loja
    </a>
</div>

</div> 
            </div>


        </div>
    </section>

)
   
}