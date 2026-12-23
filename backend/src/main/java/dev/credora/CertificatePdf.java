package dev.credora;

import com.google.zxing.*;
import com.google.zxing.qrcode.QRCodeWriter;
import org.apache.pdfbox.pdmodel.*;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.PDType0Font;
import java.io.*;
import java.util.Map;
import java.awt.Color;

class CertificatePdf {
    private final PDPageContentStream pen;
    private final PDType0Font regular,bold,serif,italic;
    private static final Color INK=new Color(24,24,57), PURPLE=new Color(101,60,211),
        GREY=new Color(78,79,110), WHITE=Color.WHITE;

    private CertificatePdf(PDDocument doc,PDPageContentStream canvas)throws IOException{
        pen=canvas;
        regular=PDType0Font.load(doc,getClass().getResourceAsStream("/static/DMSans_400Regular.ttf"));
        bold=PDType0Font.load(doc,getClass().getResourceAsStream("/static/DMSans_700Bold.ttf"));
        serif=PDType0Font.load(doc,getClass().getResourceAsStream("/fonts/LiberationSerif-Bold.ttf"));
        italic=PDType0Font.load(doc,getClass().getResourceAsStream("/fonts/LiberationSerif-Italic.ttf"));
    }
    private void rect(float x,float y,float w,float h,Color color)throws IOException{
        pen.setNonStrokingColor(color);
        pen.addRect(x,y,w,h);pen.fill();
    }
    private static final Color GOLD=new Color(161,125,48), LINE=new Color(219,218,227);
    private void text(String value,PDType0Font font,float size,float x,float y,float max,
                      float align,float tracking,Color color)throws IOException {
        float width=font.getStringWidth(value)/1000f;
        float spaces=tracking*(value.length()-1);
        size=Math.min(size,(max-spaces)/Math.max(1,width));
        pen.beginText();pen.setFont(font,size);pen.setCharacterSpacing(tracking);
        pen.setNonStrokingColor(color);pen.newLineAtOffset(x-align*(width*size+spaces),y);
        pen.showText(value);pen.endText();
    }
    private void center(String s,PDType0Font font,float size,float y,Color color)throws IOException{
        text(s,font,size,421,y,710,.5f,0,color);
    }
    private void shield(float x,float y,float r,Color fill,Color tick)throws IOException{
        pen.setNonStrokingColor(fill);
        pen.moveTo(x,y+r);pen.lineTo(x+.85f*r,y+.67f*r);pen.lineTo(x+.85f*r,y);
        pen.curveTo(x+.85f*r,y-.44f*r,x+.54f*r,y-.74f*r,x,y-r);
        pen.curveTo(x-.54f*r,y-.74f*r,x-.85f*r,y-.44f*r,x-.85f*r,y);
        pen.lineTo(x-.85f*r,y+.67f*r);pen.closePath();pen.fill();
        pen.setStrokingColor(tick);pen.setLineWidth(.145f*r);pen.setLineCapStyle(1);
        pen.moveTo(x-.4f*r,y+.04f*r);pen.lineTo(x-.12f*r,y-.23f*r);
        pen.lineTo(x+.4f*r,y+.33f*r);pen.stroke();
    }
    private void circle(float r)throws IOException{
        float x=421,y=92,k=.552285f*r;
        pen.moveTo(x+r,y);pen.curveTo(x+r,y+k,x+k,y+r,x,y+r);
        pen.curveTo(x-k,y+r,x-r,y+k,x-r,y);pen.curveTo(x-r,y-k,x-k,y-r,x,y-r);
        pen.curveTo(x+k,y-r,x+r,y-k,x+r,y);pen.stroke();
    }
    private void draw(PDPage page,Passports.Snapshot s,String url)throws Exception{
        var skills=s.skills();
        int count=skills.size(),shift=count>1?54:0;
        int score=skills.stream().mapToInt(Passports.Skill::score).sum();
        int total=skills.stream().mapToInt(Passports.Skill::total).sum();
        rect(0,0,842,595,WHITE);rect(0,586,842,9,new Color(87,37,173));
        shield(421,292,134,new Color(248,246,253),WHITE);
        shield(374,539,14,PURPLE,WHITE);
        text("Credora",serif,24,394,531,115,0,0,INK);
        text("SKILL ASSESSMENT AND VERIFICATION",regular,8,421,509,480,.5f,2,GREY);
        text("CERTIFICATE OF COMPLETION",bold,10,421,435+shift*.68f,500,.5f,3.4f,PURPLE);
        center("This is to certify that",regular,13,405+shift*.75f,GREY);
        try { center(s.name(),serif,51,353+shift*.85f,INK); }
        catch(IllegalArgumentException ex) {
            try { center(s.name(),bold,46,353+shift*.85f,INK); }
            catch(IllegalArgumentException unsupported) {
                throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.UNPROCESSABLE_ENTITY,"Name needs a supported font");
            }
        }
        rect(371,334+shift*.85f,100,1,PURPLE);
        center(count==1?"has completed all three levels of the Credora assessment in":"has completed all three levels in each subject below",
            regular,13,307+shift,GREY);
        center(count==1?skills.get(0).subject():"Technical Skills",serif,33,267+shift,INK);
        int bottom=190+shift;
        rect(61,bottom,720,.6f,LINE);rect(61,bottom+54,720,.6f,LINE);
        String date=java.time.LocalDate.parse(s.date()).format(
            java.time.format.DateTimeFormatter.ofPattern("d MMMM uuuu",java.util.Locale.ENGLISH));
        String[] titles={"LEVELS COMPLETED","HIGHEST LEVEL","FINAL SCORE","DATE OF ISSUE"};
        String[] values={"3 of 3","Advanced",Math.round(1000d*score/total)/10d+"%",date};
        values[2]=values[2].replace(".0%","%");
        for(int i=0;i<4;i++){
            if(i>0)rect(61+180*i,bottom,.6f,54,LINE);
            text(titles[i],regular,8,151+180*i,bottom+34,160,.5f,1.45f,GREY);
            text(values[i],bold,13,151+180*i,bottom+14,160,.5f,0,INK);
        }
        if(count>1){
            int cols=Math.min(4,count);
            for(int i=0;i<count;i++){
                var k=skills.get(i);
                text(k.subject()+"   "+k.score()+"/"+k.total(),regular,10,
                    61+(i%cols+.5f)*720/cols,225-14*(i/cols),168,.5f,0,GREY);
            }
        }
        text("Credora",italic,21,64,90,170,0,0,INK);
        rect(64,81,168,.7f,GREY);
        text("VERIFICATION AUTHORITY",regular,8,64,67,170,0,1.35f,GREY);
        pen.setStrokingColor(GOLD);pen.setLineWidth(1.2f);circle(31);pen.setLineWidth(.55f);circle(26);
        shield(421,96,14,GOLD,WHITE);
        text("CREDORA",bold,5.4f,421,74,38,.5f,.8f,GOLD);
        text("VERIFICATION CODE",regular,8,678,111,208,1,1.55f,GREY);
        text(s.id(),bold,10,678,95,208,1,0,INK);
        text("Verify certificate",bold,10,678,78,208,1,0,PURPLE);
        text("Scan QR or enter the code on Credora",regular,8.5f,678,65,208,1,0,GREY);
        var link=new org.apache.pdfbox.pdmodel.interactive.annotation.PDAnnotationLink();
        var action=new org.apache.pdfbox.pdmodel.interactive.action.PDActionURI();
        action.setURI(url);link.setAction(action);
        link.setRectangle(new PDRectangle(535,48,246,86));
        var border=new org.apache.pdfbox.pdmodel.interactive.annotation.PDBorderStyleDictionary();
        border.setWidth(0);link.setBorderStyle(border);page.getAnnotations().add(link);
        var qr=new QRCodeWriter().encode(url,BarcodeFormat.QR_CODE,1,1,Map.of(EncodeHintType.MARGIN,4));
        float unit=88f/qr.getWidth();
        for(int i=0;i<qr.getWidth();i++)for(int j=0;j<qr.getHeight();j++)
            if(qr.get(i,j))rect(693+i*unit,48+(qr.getHeight()-1-j)*unit,unit+.06f,unit+.06f,INK);
        rect(61,43,720,.65f,LINE);
        center("Credora verifies the recorded assessment results. Practice was unproctored and identity was not independently verified.",
            regular,8.5f,23,GREY);
    }
    static byte[] render(Passports.Snapshot s,String url)throws Exception{
        try(PDDocument doc=new PDDocument();var bytes=new ByteArrayOutputStream()){
            PDPage page=new PDPage(new PDRectangle(842,595));doc.addPage(page);
            doc.getDocumentInformation().setTitle("Credora | "+s.id());
            try(var canvas=new PDPageContentStream(doc,page)){
                new CertificatePdf(doc,canvas).draw(page,s,url);
            }
            doc.save(bytes);return bytes.toByteArray();
        }
    }
}
